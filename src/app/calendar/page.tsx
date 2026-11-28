"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import interactionPlugin from "@fullcalendar/react/interaction";
import googleCalendarPlugin from "@fullcalendar/google-calendar";
import classicThemePlugin from "@fullcalendar/react/themes/classic";
import type { EventApi, EventClickInfo } from "@fullcalendar/react";
import React, { useMemo } from "react";
import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/classic/theme.css";
import "@fullcalendar/react/themes/classic/palette.css";

import "./calendar.css";
import Page from "../components/Page";

export default function Calendar() {
  const calendarApiKey = process.env.NEXT_PUBLIC_CALENDAR_KEY;
  const [selectedEvent, setSelectedEvent] = React.useState<EventApi | null>(
    null
  );
  const [open, setOpen] = React.useState(false);

  const handleOpen = (info: EventClickInfo) => {
    info.jsEvent.preventDefault();
    setSelectedEvent(info.event);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedEvent(null);
  };

  const plugins = useMemo(
    () => [
      dayGridPlugin,
      timeGridPlugin,
      interactionPlugin,
      googleCalendarPlugin,
      classicThemePlugin,
    ],
    []
  );

  const eventSources = useMemo(
    () =>
      calendarApiKey
        ? [
            {
              googleCalendarId:
                "c_bc0c9aa60cff0cf0270757b3b55043c4656553455e3b6fca1d121d4f082f1e3c@group.calendar.google.com",
            },
          ]
        : [],
    [calendarApiKey]
  );

  return (
    <Page>
      <div
        className="team-calendar"
        style={{
          backgroundColor: "white",
          padding: 8,
          margin: 0,
        }}
      >
        <FullCalendar
          plugins={plugins}
          height={"calc(95vh - 103px - 64px)"}
          initialView="dayGridMonth"
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek,timeGridDay",
          }}
          googleCalendarApiKey={calendarApiKey}
          eventSources={eventSources}
          eventClick={handleOpen}
          eventColor="#861f41"
          eventDisplay="block"
        />
      </div>
      {open && selectedEvent && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2000,
          }}
          onClick={handleClose}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: 24,
              borderRadius: 8,
              maxWidth: 400,
              width: "100%",
              margin: 16,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ margin: 0, paddingBottom: 16 }}>{selectedEvent.title}</h2>
            <p style={{ margin: 0, color: "var(--color-text-secondary)" }}>
              {selectedEvent.start
                ? new Intl.DateTimeFormat(undefined, { dateStyle: "long" }).format(
                    selectedEvent.start
                  )
                : null}
            </p>
            <p style={{ margin: 0, color: "var(--color-text-secondary)" }}>
              {selectedEvent.start
                ? new Intl.DateTimeFormat(undefined, { timeStyle: "short" }).format(
                    selectedEvent.start
                  )
                : null}
              {selectedEvent.end ? " - " : null}
              {selectedEvent.end
                ? new Intl.DateTimeFormat(undefined, { timeStyle: "short" }).format(
                    selectedEvent.end
                  )
                : null}
            </p>
            <div style={{ textAlign: "center", marginTop: 16 }}>
              <a
                href={selectedEvent.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: "var(--color-primary)",
                  color: "white",
                  padding: "8px 16px",
                  borderRadius: 4,
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                Event Link
              </a>
            </div>
          </div>
        </div>
      )}
    </Page>
  );
}
