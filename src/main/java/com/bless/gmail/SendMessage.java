package com.bless.gmail;

import com.google.api.services.gmail.Gmail;
import com.google.api.services.gmail.model.Message;
import javax.mail.MessagingException;
import javax.mail.internet.MimeMessage;
import java.io.IOException;

public class SendMessage {
  /**
   * Send an email using the provided Gmail service.
   */
  public static Message sendEmail(Gmail service,
                                  String fromEmailAddress,
                                  String toEmailAddress,
                                  String subject,
                                  String htmlBody)
      throws MessagingException, IOException {
    MimeMessage email = CreateEmail.createEmail(toEmailAddress, fromEmailAddress, subject, htmlBody);
    Message message = CreateMessage.createMessageWithEmail(email);
    message = service.users().messages().send("me", message).execute();
    return message;
  }
}
