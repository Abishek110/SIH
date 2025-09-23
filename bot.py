from dotenv import load_dotenv
import telegram
load_dotenv()

from telegram import Update, Bot
from telegram.ext import Application, CommandHandler, MessageHandler, filters, ContextTypes
import gspread
from datetime import datetime
import os
import asyncio
import random

# ====== CONFIG ======
BOT_TOKEN = os.getenv("BOT_TOKEN")       # Telegram bot token from .env
SHEET_NAME = os.getenv("SHEET_NAME", "Complaints")  # Google Sheet name

# ====== GOOGLE SHEETS SETUP ======
sheet = None
try:
    gc = gspread.service_account(filename="credentials.json")
    sheet = gc.open(SHEET_NAME).sheet1
    print("✅ Google Sheets integration configured successfully!")
except Exception as e:
    print(f"⚠️ Error with Google Sheets setup: {e}")
    sheet = None

# ====== MESSAGES ======
MESSAGES = {
    "en": {
        "start": "Welcome to the Government of India Citizen Grievance Portal.\nPlease select your language:\nType 'English' or 'Hindi'",
        "language_selected": "Language set to English. Type 'Hello' to proceed.",
        "hello_response": "Do you want to file a complaint? Reply 'Yes' to proceed or 'No' to exit.",
        "ask_address": "Provide the complete address or locality of the issue.",
        "ask_complaint": "Provide detailed information about your grievance.",
        "complaint_recorded": "Your grievance has been successfully registered.",
        "sheets_error": "Technical error. Please try later.",
        "recording_error": "Error: {}",
        "no_complaint": "Thank you. Type 'Hello' to register a complaint in future.",
        "default_response": "Invalid input. Type 'Hello' to register or 'status' to check.",
        "invalid_language": "Select a valid language: 'English' or 'Hindi'",
        "status_request": "Please provide your Complaint ID to check status.",
        "status_found": "Complaint Status: {}\nThank you for using the grievance portal!",
        "status_not_found": "No complaint found with this ID. Please verify and try again."
    },
    "hi": {
        "start": "भारत सरकार के नागरिक शिकायत पोर्टल में आपका स्वागत है। भाषा चुनें:\n'English' या 'Hindi' टाइप करें",
        "language_selected": "भाषा हिंदी में सेट। शिकायत के लिए 'Hello' टाइप करें।",
        "hello_response": "क्या आप शिकायत दर्ज करना चाहते हैं? 'Yes' या 'No' टाइप करें।",
        "ask_address": "कृपया समस्या का पूरा पता दें।",
        "ask_complaint": "अपनी शिकायत का विवरण दें।",
        "complaint_recorded": "आपकी शिकायत सफलतापूर्वक दर्ज की गई।",
        "sheets_error": "तकनीकी त्रुटि। बाद में प्रयास करें।",
        "recording_error": "त्रुटि: {}",
        "no_complaint": "धन्यवाद। भविष्य में 'Hello' टाइप करें।",
        "default_response": "अमान्य इनपुट। नई शिकायत के लिए 'Hello', स्थिति के लिए 'status' टाइप करें।",
        "invalid_language": "सही भाषा चुनें: 'English' या 'Hindi'",
        "status_request": "कृपया अपनी शिकायत की Complaint ID दर्ज करें।",
        "status_found": "शिकायत की स्थिति: {}\nधन्यवाद।",
        "status_not_found": "इस ID से कोई शिकायत नहीं मिली। कृपया जांचें और पुनः प्रयास करें।"
    }
}

# ====== USER STATE ======
user_states = {}    # idle, language_selection, awaiting_confirmation, waiting_for_address, waiting_for_complaint, waiting_for_status
user_data = {}      # Temporarily stores user complaint info
user_languages = {} # Stores user's chosen language

def get_message(user_id: int, key: str, *args) -> str:
    lang = user_languages.get(user_id, "en")
    message = MESSAGES[lang].get(key, MESSAGES["en"][key])
    return message.format(*args) if args else message

# ====== HELPERS ======
def _canonicalize_key(key: str) -> str:
    return "".join(ch for ch in str(key).lower() if ch.isalnum())

def _normalize_record(record: dict) -> dict:
    mapping = {
        "timestamp": "Timestamp",
        "username": "Username",
        "telegramid": "Telegram_ID",
        "address": "Address",
        "complaint": "Complaint",
        "language": "Language",
        "status": "Status",
        "complaintid": "Complaint_ID",
    }
    normalized = {}
    for k, v in record.items():
        canon = _canonicalize_key(k)
        target = mapping.get(canon)
        if target:
            normalized[target] = v
    return normalized

def _localize_status(lang: str, status_value: str) -> str:
    normalized = str(status_value).strip().lower()
    if normalized in {"registered", "registerd", "regd"}:
        key = "registered"
    elif normalized in {"pending", "inprogress", "in progress"}:
        key = "pending"
    elif normalized in {"resolved", "closed", "done"}:
        key = "resolved"
    else:
        return status_value
    if lang == "hi":
        return {"registered": "पंजीकृत", "pending": "लंबित", "resolved": "निराकृत"}[key]
    return {"registered": "Registered", "pending": "Pending", "resolved": "Resolved"}[key]

# ====== HANDLERS ======
async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    user_id = update.effective_user.id
    user_states[user_id] = "language_selection"
    user_data[user_id] = {}
    user_languages[user_id] = "en"
    await update.message.reply_text(MESSAGES["en"]["start"])

async def handle_message(update: Update, context: ContextTypes.DEFAULT_TYPE):
    user_id = update.effective_user.id
    text = update.message.text.strip().lower()

    if user_id not in user_states:
        user_states[user_id] = "idle"
        user_data[user_id] = {}
        user_languages[user_id] = "en"

    state = user_states[user_id]

    # ====== LANGUAGE SELECTION ======
    if state == "language_selection":
        if text in ["english", "eng", "en"]:
            user_languages[user_id] = "en"
        elif text in ["hindi", "hin", "hi"]:
            user_languages[user_id] = "hi"
        else:
            await update.message.reply_text(get_message(user_id, "invalid_language"))
            return
        await update.message.reply_text(get_message(user_id, "language_selected"))
        user_states[user_id] = "idle"
        return

    # ====== GREETING ======
    if text == "hello":
        await update.message.reply_text(get_message(user_id, "hello_response"))
        user_states[user_id] = "awaiting_confirmation"
        return

    # ====== COMPLAINT CONFIRMATION ======
    if state == "awaiting_confirmation":
        if text in ["yes", "y", "हाँ", "हां"]:
            await update.message.reply_text(get_message(user_id, "ask_address"))
            user_states[user_id] = "waiting_for_address"
        else:
            await update.message.reply_text(get_message(user_id, "no_complaint"))
            user_states[user_id] = "idle"
        return

    # ====== ADDRESS INPUT ======
    if state == "waiting_for_address":
        user_data[user_id]["address"] = update.message.text.strip()
        await update.message.reply_text(get_message(user_id, "ask_complaint"))
        user_states[user_id] = "waiting_for_complaint"
        return

    # ====== COMPLAINT INPUT ======
    if state == "waiting_for_complaint":
        user_data[user_id]["complaint"] = update.message.text.strip()
        timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        username = update.effective_user.first_name
        telegram_id = user_id
        address = user_data[user_id].get("address", "")
        language = user_languages.get(user_id, "en")

        try:
            if sheet:
                header_row = sheet.row_values(1)
                expected_headers = ["Timestamp","Username","Telegram_ID","Address","Complaint","Language","Status","Complaint_ID"]

                if not header_row or any(h.strip() == "" for h in header_row) or len(header_row) < len(expected_headers):
                    sheet.delete_rows(1)
                    sheet.insert_row(expected_headers, 1)
                    print("✅ Header row fixed in Google Sheet.")

                # Ensure unique complaint ID
                existing_ids = [str(r.get("Complaint_ID", "")) for r in sheet.get_all_records()]
                while True:
                    complaint_id = str(random.randint(1000000000, 9999999999))
                    if complaint_id not in existing_ids:
                        break

                # Append new complaint
                sheet.append_row([timestamp, username, telegram_id, address, update.message.text.strip(), language, "Registered", complaint_id])
                await update.message.reply_text(
                    f"✅ Your grievance has been registered successfully.\nComplaint ID: {complaint_id}\nYou can check the status anytime by typing 'status'."
                )
            else:
                await update.message.reply_text(get_message(user_id, "sheets_error"))
        except Exception as e:
            await update.message.reply_text(get_message(user_id, "recording_error", str(e)))

        user_states[user_id] = "idle"
        user_data[user_id] = {}
        return

    # ====== STATUS CHECK ======
    if text in ["status", "स्थिति", "check status", "complaint status"]:
        await update.message.reply_text(get_message(user_id, "status_request"))
        user_states[user_id] = "waiting_for_status"
        return

    # ====== FETCH STATUS ======
    if state == "waiting_for_status":
        complaint_id_query = text.strip()
        try:
            if sheet:
                all_records_raw = sheet.get_all_records(expected_headers=["Timestamp","Username","Telegram_ID","Address","Complaint","Language","Status","Complaint_ID"])
                all_records = [_normalize_record(r) for r in all_records_raw]

                match = None
                for record in all_records:
                    cid = str(record.get("Complaint_ID", "")).strip()
                    if complaint_id_query == cid:
                        match = record
                        break

                if match:
                    status_raw = match.get("Status", "Registered")
                    localized_status = _localize_status(user_languages.get(user_id, "en"), status_raw)
                    await update.message.reply_text(f"Complaint Status: {localized_status}\nThank you for using the grievance portal!")
                else:
                    await update.message.reply_text(get_message(user_id, "status_not_found"))
            else:
                await update.message.reply_text(get_message(user_id, "sheets_error"))
        except Exception as e:
            await update.message.reply_text(f"Error fetching status: {e}")

        user_states[user_id] = "idle"
        return

    # ====== DEFAULT RESPONSE ======
    await update.message.reply_text(get_message(user_id, "default_response"))

# ====== CLEANUP ======
async def clean_bot(bot: Bot):
    try:
        await bot.delete_webhook(drop_pending_updates=True)
        print("✅ Cleared webhook and dropped pending updates.")
    except Exception as e:
        print(f"⚠️ Cleanup warning: {e}")

# ====== MAIN ======
def main():
    if not BOT_TOKEN:
        print("❌ BOT_TOKEN not set in environment!")
        return

    try:
        app = Application.builder().token(BOT_TOKEN).build()
        asyncio.get_event_loop().run_until_complete(clean_bot(app.bot))

        app.add_handler(CommandHandler("start", start))
        app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle_message))

        print("🚀 Government complaint bot is running...")
        app.run_polling(drop_pending_updates=True)

    except Exception as e:
        print(f"⚠️ Bot error: {e}")

if __name__ == "__main__":
    main()
