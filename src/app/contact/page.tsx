import SectionHeading from "@/components/SectionHeading";
import SimpleForm from "@/components/forms/SimpleForm";
import { submitContactMessage } from "@/app/actions/forms";

export const metadata = { title: "Contact — SideQuest" };

export default function ContactPage() {
  return (
    <div className="px-4 py-16">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          title="Contact Us"
          subtitle="General questions, venue partnerships, sponsor inquiries, artist/DJ bookings, chapter applications, or press."
        />

        <div className="mt-10">
          <SimpleForm
            fields={[
              { name: "name", label: "Name", required: true },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "phone", label: "Phone", type: "tel" },
              { name: "instagram", label: "Instagram" },
              {
                name: "reason",
                label: "Reason for Contact",
                type: "select",
                required: true,
                options: [
                  "General Questions",
                  "Venue Partnerships",
                  "Sponsor Inquiries",
                  "Artist / DJ Bookings",
                  "Chapter Applications",
                  "Press / Media",
                ],
              },
              { name: "message", label: "Message", type: "textarea", required: true },
            ]}
            submitLabel="Send Message"
            action={submitContactMessage}
            formName="contact_message"
          />
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-sq-silver">
          <p>
            Instagram:{" "}
            <a href="https://instagram.com/sidequest.ucr" className="text-sq-blue" target="_blank" rel="noreferrer">
              @sidequest.ucr
            </a>
          </p>
          <p className="mt-1">
            Email: <a href="mailto:hello@sidequest.com" className="text-sq-blue">hello@sidequest.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}
