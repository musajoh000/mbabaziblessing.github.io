package com.bless.gmail;

import com.google.api.services.gmail.Gmail;
import com.google.api.services.gmail.model.Draft;
import com.google.api.services.gmail.model.Message;
import javax.mail.MessagingException;
import java.io.IOException;

public class CreateDraft {
  public static Draft createDraft(Gmail service,
                                  String fromEmailAddress,
                                  String toEmailAddress,
                                  String subject,
                                  String htmlBody)
      throws MessagingException, IOException {
    // Build MimeMessage
    javax.mail.internet.MimeMessage email = CreateEmail.createEmail(toEmailAddress, fromEmailAddress, subject, htmlBody);
    // Wrap in Gmail Message
    Message message = CreateMessage.createMessageWithEmail(email);

    Draft draft = new Draft();
    draft.setMessage(message);
    draft = service.users().drafts().create("me", draft).execute();
    return draft;
  }
}
