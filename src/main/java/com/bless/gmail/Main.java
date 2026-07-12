package com.bless.gmail;

import com.google.api.services.gmail.Gmail;
import com.google.api.services.gmail.model.Message;

public class Main {
  public static void main(String[] args) throws Exception {
    System.out.println("Starting Gmail sample...");
    Gmail service = GmailService.getGmailService();

    String from = "me"; // uses the authenticated Gmail account
    String to = System.getenv("EMAIL_RECIPIENT");
    if (to == null || to.isBlank()) {
      throw new IllegalArgumentException("Missing required environment variable: EMAIL_RECIPIENT");
    }

    String subject = System.getenv().getOrDefault("EMAIL_SUBJECT", "Bless Fashion House - Test Email");

    // Load a simple HTML template from resources (or supply inline)
    String htmlBody = Utils.loadResourceAsString("templates/order-confirmation.html");

    Message sent = SendMessage.sendEmail(service, from, to, subject, htmlBody);
    System.out.println("Sent message id: " + sent.getId());
  }
}
