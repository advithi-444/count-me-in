"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { TextArea, TextField } from "@/components/TextField";
import { suggestText } from "@/content/text";

// It only checks the boxes for now. Nothing is sent or saved until there is a backend.
export function SuggestForm() {
  const [name, setName] = useState("");
  const [why, setWhy] = useState("");
  const [message, setMessage] = useState("");

  function send(event: FormEvent) {
    event.preventDefault();
    const filled = name.trim() && why.trim();
    setMessage(filled ? suggestText.notSent : suggestText.empty);
  }

  return (
    <Card>
      <form onSubmit={send}>
        <TextField
          label={suggestText.name}
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setMessage("");
          }}
        />
        <TextArea
          label={suggestText.why}
          rows={4}
          value={why}
          onChange={(event) => {
            setWhy(event.target.value);
            setMessage("");
          }}
        />
        <Button type="submit" colour="rust" full>
          {suggestText.send}
        </Button>
        <p role="status" className="mt-2.5">
          {message}
        </p>
      </form>
    </Card>
  );
}
