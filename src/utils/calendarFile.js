// "Sync to my Calendar": builds one .ics file with the month's events and downloads it.
// Opening the file adds the events to Google Calendar, Apple Calendar or Outlook.
import { EVENT_LOCATION } from '../data/events.js'

const pad = (n) => String(n).padStart(2, '0')

// "7:00 PM" on "2026-12-17" -> "20261217T190000" (local time, as the club runs it)
function stamp(iso, time, nextDayIfBefore) {
  const [clock, half] = time.split(' ')
  let [hours, minutes] = clock.split(':').map(Number)
  if (half === 'PM' && hours !== 12) hours += 12
  if (half === 'AM' && hours === 12) hours = 0
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d, hours, minutes)
  if (nextDayIfBefore && date <= nextDayIfBefore) date.setDate(date.getDate() + 1)
  return { text: `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(date.getHours())}${pad(date.getMinutes())}00`, date }
}

const escape = (text) => text.replace(/\\/g, '\\\\').replace(/[,;]/g, (c) => `\\${c}`).replace(/\n/g, '\\n')

export function calendarFile(events) {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Padel Park x Ash//Events//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH']
  for (const event of events) {
    const start = stamp(event.date, event.time)
    const end = stamp(event.date, event.endTime, start.date)
    lines.push('BEGIN:VEVENT', `UID:${event.id}@padelpark-ash`, `DTSTAMP:${start.text}`, `DTSTART:${start.text}`, `DTEND:${end.text}`,
      `SUMMARY:${escape(event.title)}`, `DESCRIPTION:${escape(event.description)}`, `LOCATION:${escape(EVENT_LOCATION)}`, 'END:VEVENT')
  }
  lines.push('END:VCALENDAR')
  return lines.join('\r\n')
}

export function downloadCalendar(events, fileName) {
  const blob = new Blob([calendarFile(events)], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
