"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import interactionPlugin from "@fullcalendar/react/interaction";
import googleCalendarPlugin from "@fullcalendar/google-calendar";
import classicThemePlugin from "@fullcalendar/react/themes/classic";
import type { EventApi, EventClickInfo } from "@fullcalendar/react";
import React, { useEffect, useMemo } from "react";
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

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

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
      <div className="team-calendar">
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
      {open ? (
        <div className="modal-backdrop" onClick={handleClose}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="calendar-event-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 className="modal__title" id="calendar-event-title">
              {selectedEvent?.title}
            </h2>
            <div className="modal__content">
              <p className="modal__text">
                {selectedEvent?.start
                  ? new Intl.DateTimeFormat(undefined, {
                      dateStyle: "long",
                    }).format(selectedEvent.start)
                  : null}
              </p>
              <p className="modal__text">
                {selectedEvent?.start
                  ? new Intl.DateTimeFormat(undefined, {
                      timeStyle: "short",
                    }).format(selectedEvent.start)
                  : null}
                {selectedEvent?.end ? " - " : null}
                {selectedEvent?.end
                  ? new Intl.DateTimeFormat(undefined, {
                      timeStyle: "short",
                    }).format(selectedEvent.end)
                  : null}
              </p>
            </div>
            <div className="modal__actions">
              <a
                className="modal__button"
                href={selectedEvent?.url}
                target="_blank"
                rel="noreferrer"
              >
                Event Link
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </Page>
  );
}
