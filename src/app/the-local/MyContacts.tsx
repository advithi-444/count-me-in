"use client";

import { useState, type FormEvent } from "react";
import { Button, buttonStyle } from "@/components/Button";
import { Card } from "@/components/Card";
import { TextField } from "@/components/TextField";
import { showToast } from "@/components/Toast";
import { buttons, emergencyText } from "@/content/text";
import { phoneLink } from "@/lib/links";
import {
  addContact,
  MAX_CONTACTS,
  removeContact,
  useReady,
  useStored,
} from "@/lib/storage";

// Up to 5 people to call. They stay on this phone and are never sent anywhere.
export function MyContacts() {
  const { contacts } = useStored();
  const ready = useReady();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [problem, setProblem] = useState("");

  function add(event: FormEvent) {
    event.preventDefault();
    if (!addContact({ name, phone })) return setProblem(emergencyText.notValid);
    setName("");
    setPhone("");
    setProblem("");
    showToast(emergencyText.added);
  }

  function remove(index: number) {
    const contact = contacts[index];
    removeContact(index);
    showToast(emergencyText.removed, {
      label: buttons.undo,
      onClick: () => addContact(contact, index),
    });
  }

  return (
    // Invisible until the phone has looked up the contacts, so "No contacts yet" never flashes by
    <Card className={`mt-stack ${ready ? "" : "invisible"}`}>
      <h3 className="mb-2.5 font-poster text-heading tracking-poster uppercase">
        {emergencyText.mine}
      </h3>
      {contacts.length > 0 ? (
        <ul>
          {contacts.map((contact, index) => (
            <li
              key={`${index} ${contact.name}`}
              className="mb-1.5 flex zoomed:flex-wrap items-center gap-2 border-b-2 border-dotted border-ink/35 py-2"
            >
              <div className="min-w-0 flex-1 zoomed:basis-full">
                <b className="block text-contact wrap-anywhere">
                  {contact.name}
                </b>
                <span className="text-button">{contact.phone}</span>
              </div>
              <a
                href={phoneLink(contact.phone)}
                aria-label={`${emergencyText.call} ${contact.name}`}
                className={buttonStyle({
                  colour: "rust",
                  size: "call",
                  raised: true,
                })}
              >
                {emergencyText.call}
              </a>
              <Button
                size="square"
                aria-label={`${buttons.remove}: ${contact.name}`}
                onClick={() => remove(index)}
              >
                ✕
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mb-2.5">{emergencyText.none}</p>
      )}
      {contacts.length < MAX_CONTACTS ? (
        <form onSubmit={add} noValidate>
          <TextField
            label={emergencyText.name}
            value={name}
            maxLength={30}
            onChange={(event) => {
              setName(event.target.value);
              setProblem("");
            }}
          />
          <TextField
            label={emergencyText.phone}
            type="tel"
            value={phone}
            maxLength={16}
            onChange={(event) => {
              setPhone(event.target.value);
              setProblem("");
            }}
          />
          <Button type="submit" colour="gold" full>
            {emergencyText.add}
          </Button>
          <p role="status" className="mt-2.5">
            {problem}
          </p>
        </form>
      ) : (
        <p>{emergencyText.full(MAX_CONTACTS)}</p>
      )}
    </Card>
  );
}
