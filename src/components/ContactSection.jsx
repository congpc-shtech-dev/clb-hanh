import { Fragment } from "react";
import { CONTACTS } from "../data/siteContent";

export function ContactSection() {
  return (
    <section className="block" id="lien-he">
      <h2>Liên hệ</h2>
      <div className="contacts">
        {CONTACTS.map((contact) => (
          <div key={contact.title} className="contact">
            <h3>{contact.title}</h3>
            <dl>
              {contact.details.map((item) => (
                <Fragment key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </Fragment>
              ))}
              {contact.links.length > 0 && (
                <>
                  <dt>Kênh</dt>
                  <dd>
                    {contact.links.map((link, index) => (
                      <Fragment key={link.href}>
                        {index > 0 && " · "}
                        <a href={link.href} target="_blank" rel="noopener noreferrer">
                          {link.label}
                        </a>
                      </Fragment>
                    ))}
                  </dd>
                </>
              )}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
