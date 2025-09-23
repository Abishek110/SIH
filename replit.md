# Telegram Complaint Bot

## Overview

This is a multilingual Telegram bot application designed to handle and process complaints from users in both English and Hindi. The bot interacts with users through a conversational interface, collecting complaint information and storing it in Google Sheets for record-keeping and management purposes. The bot implements a state-based conversation flow with language selection to guide users through the complaint submission process in their preferred language.

## Key Features

- **Multilingual Support**: Full support for English and Hindi languages with automatic language detection and responses
- **Language Selection**: Users can choose their preferred language at the start of interaction
- **Google Sheets Integration**: Secure storage of complaint data including language preference
- **State-based Conversation**: Guided flow for complaint submission with error handling

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Bot Framework
- **Technology**: Python-telegram-bot library
- **Architecture Pattern**: Event-driven message handling with state management
- **State Management**: In-memory user state tracking using dictionaries (`user_states` and `user_data`)
- **Conversation Flow**: State-based interaction where users progress through different stages of complaint submission

### Message Processing
- **Handler Types**: CommandHandler for bot commands (like /start) and MessageHandler for text messages
- **User Session Management**: Each user maintains individual state and temporary data storage
- **Flow Control**: Conversational bot that guides users through a multi-step complaint process

### Data Storage
- **Primary Storage**: Google Sheets integration for complaint records
- **Sheet Structure**: Single worksheet named 'Complaints' for storing all complaint data
- **Temporary Storage**: In-memory dictionaries for maintaining user session data during conversation flow

### Security and Configuration
- **Environment Variables**: Secure credential management using environment variables
- **Token Security**: Bot token stored securely in environment variables
- **Error Handling**: Graceful fallback when credentials are unavailable or malformed

## External Dependencies

### Google Sheets Integration
- **Library**: gspread (Google Sheets Python API)
- **Authentication**: Service account authentication using JSON credentials
- **Data Flow**: Bot collects complaint information and writes to designated Google Sheet
- **Error Handling**: Validates credentials and handles connection failures

### Telegram Bot API
- **Library**: python-telegram-bot
- **Features**: Command handling, message filtering, and async message processing
- **Update Processing**: Handles incoming messages and commands from Telegram users

### Environment Configuration
- **BOT_TOKEN**: Telegram bot authentication token
- **GOOGLE_CREDENTIALS**: JSON-formatted service account credentials for Google Sheets access
- **SHEET_NAME**: Configurable Google Sheet name for complaint storage

## Recent Changes (September 22, 2025)
- **Government-Style Messaging**: Updated to formal Government of India communication style
- **Emoji Removal**: Removed all emojis and icons from bot messages for professional appearance
- **Status Tracking**: Added complaint status column to Google Sheets with default "Registered" status
- **Status Inquiry**: Implemented functionality for users to check complaint status by searching complaint details
- **Security Enhancement**: Removed exposed credential files, using only environment variables
- **Data Safety**: Fixed critical vulnerability that could cause data loss during sheet operations
- **Production Ready**: All functionality tested and verified working correctly

## Current Status
**State**: Production-ready multilingual complaint bot with status tracking
**Architecture**: Secure, non-destructive Google Sheets integration with flexible column handling
**Messaging**: Formal Indian central government style without emojis or icons
**Features**: Complete English/Hindi support with complaint submission and status inquiry