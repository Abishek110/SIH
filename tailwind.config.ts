import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        
        /* Government color system */
        saffron: {
          DEFAULT: "hsl(var(--saffron))",
          light: "hsl(var(--saffron-light))",
        },
        "green-govt": "hsl(var(--green-govt))",
        "green-light": "hsl(var(--green-light))",
        "navy-govt": "hsl(var(--navy-govt))",
        "navy-light": "hsl(var(--navy-light))",
        
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          hover: "hsl(var(--primary-hover))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
          hover: "hsl(var(--secondary-hover))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
          light: "hsl(var(--success-light))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
          hover: "hsl(var(--card-hover))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      backgroundImage: {
        "gradient-tricolor": "var(--gradient-tricolor)",
        "gradient-hero": "var(--gradient-hero)",
        "gradient-card": "var(--gradient-card)",
      },
      boxShadow: {
        "govt": "var(--shadow-govt)",
        "card": "var(--shadow-card)",
        "elevated": "var(--shadow-elevated)",
      },
        fontFamily: {
          'govt': ['Noto Sans', 'system-ui', 'sans-serif'],
          'govt-hindi': ['Noto Sans Devanagari', 'Noto Sans', 'system-ui', 'sans-serif'],
        },
        cursor: {
          'indian': 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'24\' height=\'24\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23FF9933\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M12 2L2 7v10c0 5.55 3.84 10 9 11 1.16.21 2.76.21 3.92 0C20.16 27 24 22.55 24 17V7l-10-5z\'/%3E%3C/svg%3E") 12 12, auto',
        },
        transitionTimingFunction: {
          "smooth": "var(--transition-smooth)",
          "bounce": "var(--transition-bounce)",
        },
        animation: {
          "flag-wave": "flag-wave 3s ease-in-out infinite",
          "flag-gradient": "flag-gradient 4s ease-in-out infinite",
          "pulse-glow": "pulse-glow 2s ease-in-out infinite alternate",
          "slide-up": "slide-up 0.5s ease-out",
          "bounce-in": "bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
          "accordion-down": "accordion-down 0.2s ease-out",
          "accordion-up": "accordion-up 0.2s ease-out",
          "spin-slow": "spin 8s linear infinite",
          "wave-1": "wave-1 4s ease-in-out infinite",
          "gradient-shift": "gradient-shift 6s ease-in-out infinite",
          "move-light": "move-light 8s ease-in-out infinite",
          "float": "float 4s ease-in-out infinite",
          "sparkle": "sparkle 3s ease-in-out infinite",
        },
        keyframes: {
          "flag-wave": {
            "0%, 100%": { transform: "translateX(0) translateY(0)" },
            "25%": { transform: "translateX(2px) translateY(-1px)" },
            "50%": { transform: "translateX(0) translateY(-2px)" },
            "75%": { transform: "translateX(-2px) translateY(-1px)" },
          },
          "flag-gradient": {
            "0%, 100%": { backgroundPosition: "0% 50%" },
            "50%": { backgroundPosition: "100% 50%" },
          },
          "pulse-glow": {
            "from": { boxShadow: "0 0 20px hsl(var(--saffron) / 0.3)" },
            "to": { boxShadow: "0 0 40px hsl(var(--saffron) / 0.6)" },
          },
          "slide-up": {
            "from": { transform: "translateY(20px)", opacity: "0" },
            "to": { transform: "translateY(0)", opacity: "1" },
          },
          "bounce-in": {
            "0%": { transform: "scale(0.3)", opacity: "0" },
            "50%": { transform: "scale(1.05)", opacity: "0.8" },
            "100%": { transform: "scale(1)", opacity: "1" },
          },
          "accordion-down": {
            from: { height: "0" },
            to: { height: "var(--radix-accordion-content-height)" },
          },
          "accordion-up": {
            from: { height: "var(--radix-accordion-content-height)" },
            to: { height: "0" },
          },
          "wave-1": {
            "0%, 100%": { backgroundPosition: "0% 50%" },
            "50%": { backgroundPosition: "100% 50%" },
          },
          "gradient-shift": {
            "0%, 100%": { backgroundPosition: "0% 0%" },
            "50%": { backgroundPosition: "100% 100%" },
          },
          "move-light": {
            "0%, 100%": { backgroundPosition: "0% 0%" },
            "50%": { backgroundPosition: "100% 100%" },
          },
          "float": {
            "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
            "33%": { transform: "translateY(-10px) rotate(120deg)" },
            "66%": { transform: "translateY(5px) rotate(240deg)" },
          },
          "sparkle": {
            "0%, 100%": { opacity: "0", transform: "scale(0) rotate(0deg)" },
            "50%": { opacity: "1", transform: "scale(1) rotate(180deg)" },
          },
        },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
