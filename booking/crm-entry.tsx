/**
 * The website's booking form, mounted inside the Regen Light CRM ("+" button → New appointment).
 * Same component file as Framer (RegenQuoteForm.tsx); only the theme and wording are set here,
 * so the two can never drift apart. Built into app/vendor/booking-form.js by `npm run build:booking`.
 */
import * as React from "react"
import { createRoot } from "react-dom/client"
import RegenQuoteForm from "./RegenQuoteForm.tsx"

export type BookingResult = {
    ok: boolean
    id?: string
    status?: "scheduled" | "requested"
    startsAt?: string
    error?: string
    demo?: boolean
    /** The picked time or day, as shown to the customer ("Tue, Dec 8 at 9:00 AM"). */
    when?: string
}

export type MountOptions = {
    crmUrl?: string
    crmKey?: string
    crmMode?: "auto" | "supabase" | "http"
    /** Staff session token, once staff sign-in exists (marks bookings as made in the CRM). */
    authToken?: string
    timezone?: string
    googleApiKey?: string
    /** Optional extra copy of each booking (e.g. the Google Sheet Apps Script URL). */
    submitUrl?: string
    onBooked?: (result: BookingResult) => void
}

// CRM palette (app/styles/tokens.css): ink, forest, lime, cream, sage
const INK = "#010902"
const FOREST = "#0e241a"
const LIME = "#d0fe38"
const CREAM = "#f8f7ef"
const SAGE = "#b5cab7"
const LINE = "rgba(181, 202, 183, 0.24)"
const LINE_STRONG = "rgba(181, 202, 183, 0.36)"

const display = (fontSize: number, extra: any = {}) => ({
    fontFamily: "'Anton', Impact, 'Arial Narrow', sans-serif",
    fontWeight: 400,
    fontSize: `${fontSize}px`,
    ...extra,
})
const body = (fontSize: number, fontWeight = 400, extra: any = {}) => ({
    fontFamily: "'Clash Display', 'Helvetica Neue', Arial, sans-serif",
    fontWeight,
    fontSize: `${fontSize}px`,
    ...extra,
})
const label = (fontSize: number, extra: any = {}) => ({
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif",
    fontWeight: 700,
    fontSize: `${fontSize}px`,
    letterSpacing: "0.06em",
    ...extra,
})

const THEME = {
    colors: {
        accent: LIME,
        onAccent: INK,
        glow: "rgba(208, 254, 56, 0.16)",
        asterisk: LIME,
        background: FOREST,
        inputBg: INK,
        optionBg: "#0a1c14",
        selectedBg: "#16341f",
        heading: CREAM,
        text: CREAM,
        textSoft: "#dbe5dc",
        muted: SAGE,
        labelText: SAGE,
        stepLabel: LIME,
        backText: SAGE,
        placeholder: "rgba(181, 202, 183, 0.56)",
        disabledText: "rgba(181, 202, 183, 0.64)",
        error: "#f2847b",
    },
    borderColors: {
        cardBorder: "transparent",
        divider: LINE,
        stepLine: LINE_STRONG,
        stepLineActive: LIME,
        stepBoxBorder: LINE_STRONG,
        inputBorder: LINE_STRONG,
        focusBorder: LIME,
        optionBorder: LINE,
        optionSelectedBorder: LIME,
        iconBoxBorder: "rgba(208, 254, 56, 0.36)",
        infoBorder: LINE,
        chipBorder: LINE,
        uploadBorder: LINE_STRONG,
    },
    sizes: { cardBorderWidth: 0, padding: 24 },
    vehicleBar: {
        background: INK,
        border: LINE,
        nameColor: CREAM,
        badgeFill: LIME,
        badgeText: INK,
    },
    doneSummary: { labelColor: SAGE, priceColor: LIME },
    addressDropdown: {
        background: FOREST,
        border: LIME,
        divider: LINE,
        hoverBg: "#16341f",
        mainText: CREAM,
        subText: SAGE,
        icon: LIME,
    },
    titleFont: display(34, { lineHeight: "1.05em" }),
    subtitleFont: body(15, 400, { lineHeight: "1.45em" }),
    stepLabelFont: label(14, { letterSpacing: "0.16em", lineHeight: "1em" }),
    backFont: label(14, { letterSpacing: "0.12em", lineHeight: "1em" }),
    stepNumberFont: body(14, 700, { lineHeight: "1em" }),
    labelFont: label(15, { lineHeight: "1.2em" }),
    inputFont: body(16, 400, { lineHeight: "1.2em" }),
    optionTitleFont: body(16, 700, { lineHeight: "1.25em" }),
    optionHintFont: body(13, 400, { lineHeight: "1.4em" }),
    priceFont: display(32, { lineHeight: "1em" }),
    donePriceFont: display(64, { lineHeight: "1em" }),
    badgeFont: label(13, { letterSpacing: "0.08em", lineHeight: "1.2em" }),
    totalLabelFont: label(13, { letterSpacing: "0.12em", lineHeight: "1.3em" }),
    buttonFont: body(16, 700, { letterSpacing: "0.08em", lineHeight: "1em" }),
    bottomBackFont: body(15, 700, { letterSpacing: "0.08em", lineHeight: "1em" }),
    noteFont: body(12, 400, { lineHeight: "1.5em" }),
    suggestionFont: body(14, 700, { lineHeight: "1.3em" }),
    suggestionHintFont: body(12, 400, { lineHeight: "1.3em" }),
    vehicleNameFont: body(15, 700, { letterSpacing: "0.02em", lineHeight: "1.2em" }),
    vehicleCaptionFont: label(13, { letterSpacing: "0.12em", lineHeight: "1.2em" }),
    dayFont: display(24, { lineHeight: "1em" }),
    slotFont: body(15, 700, { lineHeight: "1em" }),
    scheduleLabelFont: label(13, { letterSpacing: "0.1em", lineHeight: "1.2em" }),
    textCase: { fieldLabels: "uppercase" },
    doneButton: { label: "Book another" },
}

// Same form, worded for staff booking on a customer's behalf
const STAFF_TEXT = {
    step4Subtitle: "Where we'll meet the customer, and how they'd like to hear from us.",
    finePrint: "Price follows the vehicle, same as the website.",
    submitLabel: "Save request",
    doneTitle: "Request saved",
    doneMessage: "Saved for {when}. Preferred contact: {contact}.",
    sendErrorMessage: "Couldn't save the booking. Check the connection and try again.",
}
const STAFF_SCHEDULE_TEXT = {
    subtitle: "Book an open time, or log the day the customer asked for.",
    requestNote: "Saved as a request: confirm a time with the customer, then schedule it.",
    bookLabel: "Book it",
    doneBookedTitle: "Booked",
    doneBookedMessage: "On the schedule. Preferred contact: {contact}.",
}

export function mountBookingForm(el: HTMLElement, opts: MountOptions = {}) {
    const root = createRoot(el)
    let generation = 0
    const connected = !!(opts.crmUrl && opts.crmUrl.trim())
    const render = () =>
        root.render(
            <RegenQuoteForm
                key={generation}
                {...THEME}
                text={STAFF_TEXT}
                scheduleText={STAFF_SCHEDULE_TEXT}
                behavior={{ rememberProgress: false }}
                scheduling={{
                    timezone: opts.timezone || "America/Los_Angeles",
                    // Not connected yet: show sample times so the flow can be tried out.
                    sampleTimes: !connected,
                }}
                crm={{
                    url: opts.crmUrl || "",
                    key: opts.crmKey || "",
                    mode: opts.crmMode || "auto",
                }}
                authToken={opts.authToken}
                googleApiKey={opts.googleApiKey || ""}
                submitUrl={opts.submitUrl || ""}
                source="crm"
                onSubmit={(r: BookingResult) => opts.onBooked && opts.onBooked(r)}
                style={{ maxWidth: "100%" }}
            />
        )
    render()
    return {
        /** Starts a fresh, empty form. */
        reset() {
            generation++
            render()
        },
        unmount() {
            root.unmount()
        },
    }
}
