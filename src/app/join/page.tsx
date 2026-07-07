import SectionHeading from "@/components/SectionHeading";
import SimpleForm from "@/components/forms/SimpleForm";
import { submitTeamApplication } from "@/app/actions/forms";
import { roles } from "@/data/roles";

export const metadata = { title: "Join the Team — SideQuest" };

export default function JoinPage() {
  return (
    <div className="px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Join the SideQuest Team"
          subtitle="Help build the next college event network from the inside."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((role) => (
            <div key={role.slug} className="rounded-2xl border border-white/10 bg-sq-charcoal p-6">
              <h3 className="font-display text-xl text-sq-white">{role.title}</h3>
              <p className="mt-2 text-sm text-sq-silver">{role.summary}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-20 max-w-2xl border-t border-white/10 pt-16">
        <SectionHeading title="Apply Now" />
        <div className="mt-10">
          <SimpleForm
            fields={[
              { name: "name", label: "Name", required: true },
              { name: "school", label: "School", required: true },
              { name: "year", label: "Year", type: "select", options: ["Freshman", "Sophomore", "Junior", "Senior", "Grad"] },
              {
                name: "role",
                label: "Role Interested In",
                type: "select",
                options: roles.map((r) => r.title),
                required: true,
              },
              { name: "instagram", label: "Instagram" },
              { name: "phone", label: "Phone", type: "tel" },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "experience", label: "Experience", type: "textarea" },
              { name: "availability", label: "Availability" },
              { name: "why", label: "Why SideQuest?", type: "textarea" },
              { name: "portfolio", label: "Portfolio / Social Links" },
            ]}
            submitLabel="Apply Now"
            action={submitTeamApplication}
            formName="team_application"
          />
        </div>
      </div>
    </div>
  );
}
