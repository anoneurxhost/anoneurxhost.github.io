import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { ProductPolicies } from "./index";

const List = ({ children }: { children: ReactNode }) => <ul className="list-disc pl-6 space-y-2">{children}</ul>;

const A = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
    {children}
  </Link>
);

const Mail = ({ address }: { address: string }) => (
  <a href={`mailto:${address}`} className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
    {address}
  </a>
);

const IN_DEVELOPMENT = (
  <p>
    <strong>Aegis is in development.</strong> There is no public Aegis application, account or agent yet. Where this
    page describes something that applies only once your team joins early access, it says so.
  </p>
);

export const aegisPolicies: ProductPolicies = {
  /* ============================================================== PRIVACY */
  privacy: [
    {
      id: "scope",
      title: "1. What This Policy Covers",
      content: (
        <>
          <p>
            This policy explains how Anoneurx handles personal data for Aegis, our AI-assisted security engineering
            platform. It covers the Aegis pages on anoneurx.com, early access requests and the early access programme.
          </p>
          <p>
            It adds to the general <A to="/privacy">Anoneurx Privacy Policy</A>. If the two say different things about
            Aegis, this one applies.
          </p>
          {IN_DEVELOPMENT}
        </>
      ),
    },
    {
      id: "data-today",
      title: "2. Data We Handle Today",
      content: (
        <>
          <p>Until you join early access, the only personal data involved is:</p>
          <List>
            <li><strong>What you send us:</strong> your name, email address, team and anything else you include when you ask for early access or report a vulnerability.</li>
            <li><strong>Technical request data:</strong> your IP address and browser details, received by the services that deliver our website (see section 6).</li>
          </List>
          <p>
            The Aegis pages do not run analytics or advertising trackers. Please don't put passwords, API keys, source
            code or customer data in an early access request.
          </p>
        </>
      ),
    },
    {
      id: "early-access-data",
      title: "3. Data in Early Access",
      content: (
        <>
          <p>
            Aegis is a security tool, so using it can involve sensitive material. Before we connect anything, we agree
            with your team in writing which of these Aegis may access, where it is processed and how long it is kept:
          </p>
          <List>
            <li><strong>Source code</strong> and dependency lists from the repositories you choose.</li>
            <li><strong>Server configuration and security logs</strong> from the systems you choose. Logs can contain usernames and IP addresses.</li>
            <li><strong>Findings:</strong> the issues identified, their location and their status.</li>
            <li><strong>Account details</strong> of the team members who use Aegis.</li>
          </List>
          <p>
            Your code and data stay yours. If your systems contain personal data about other people, you remain
            responsible for that data and we handle it on your instructions.
          </p>
        </>
      ),
    },
    {
      id: "use",
      title: "4. How We Use Data",
      content: (
        <>
          <List>
            <li>To reply to you and arrange early access.</li>
            <li>To investigate vulnerability reports.</li>
            <li>To provide the security analysis you asked for, once you are in early access.</li>
            <li>To keep Aegis and our website secure.</li>
          </List>
          <p>
            We do this because you asked us to, to carry out an agreement with you, or because we have a legitimate
            interest in keeping our services secure. We do not sell personal data.
          </p>
        </>
      ),
    },
    {
      id: "ai",
      title: "5. AI Processing",
      content: (
        <>
          <p>
            Parts of Aegis are designed to use AI models to explain findings and suggest fixes. If an AI feature relies
            on an outside model provider, we will tell you who the provider is and what would be sent before you turn
            the feature on.
          </p>
          <p>We will not use your source code, logs or findings to train AI models without your written permission.</p>
        </>
      ),
    },
    {
      id: "sharing",
      title: "6. Who Else Receives Data",
      content: (
        <>
          <p>Visiting the Aegis pages involves these outside services, which receive your IP address and browser details:</p>
          <List>
            <li><strong>GitHub Pages</strong> hosts the website.</li>
            <li><strong>Google Fonts and CDNFonts</strong> deliver the typefaces.</li>
          </List>
          <p>
            Messages you send us also pass through our email provider. We may disclose data if the law requires it. These
            services may process data outside your country.
          </p>
        </>
      ),
    },
    {
      id: "retention",
      title: "7. How Long We Keep Data",
      content: (
        <List>
          <li><strong>Early access requests:</strong> kept while we are handling your request and planning the programme. Ask us at any time and we will delete yours.</li>
          <li><strong>Vulnerability reports:</strong> kept as long as needed to fix the issue and keep a record of it.</li>
          <li><strong>Early access data:</strong> kept for the period agreed with your team, then deleted.</li>
        </List>
      ),
    },
    {
      id: "security",
      title: "8. Security",
      content: (
        <p>
          We limit access to the people who need it and ask only for the access a task requires. No system is completely
          secure. If a breach affects your personal data, we will tell you and the relevant authorities as the law
          requires. To report a security problem, write to <Mail address="security@anoneurx.com" />.
        </p>
      ),
    },
    {
      id: "your-rights",
      title: "9. Your Rights",
      content: (
        <>
          <p>Depending on where you live, you can ask us to:</p>
          <List>
            <li>give you a copy of your personal data,</li>
            <li>correct it or delete it,</li>
            <li>limit how we use it, or stop using it,</li>
            <li>transfer it to you in a machine-readable format.</li>
          </List>
          <p>
            Write to <Mail address="privacy@anoneurx.com" />. You can also complain to your local data protection
            authority.
          </p>
        </>
      ),
    },
    {
      id: "changes",
      title: "10. Changes and Related Policies",
      content: (
        <>
          <p>
            We will update this policy as Aegis develops, and change the date at the top when we do. If a change affects
            data you have already given us, we will contact you first.
          </p>
          <p>
            See also the <A to="/cookies/aegis">Aegis Cookie Policy</A> and the{" "}
            <A to="/terms/aegis">Aegis Terms of Service</A>.
          </p>
        </>
      ),
    },
  ],

  /* ============================================================== COOKIES */
  cookies: [
    {
      id: "summary",
      title: "1. Summary",
      content: (
        <>
          <p>
            <strong>The Aegis pages on anoneurx.com set one cookie, and only after you make a choice in our cookie
            pop-up.</strong> It is called <code>_consent</code>, it remembers that choice, and it lasts 12 months. The
            Aegis pages have no analytics, advertising or social media trackers today.
          </p>
          <p>
            This policy covers the Aegis pages. Other parts of the website are covered by the general{" "}
            <A to="/cookies">Anoneurx Cookie Policy</A>.
          </p>
        </>
      ),
    },
    {
      id: "browser-storage",
      title: "2. Browser Storage",
      content: (
        <>
          <p>
            Websites can also save small amounts of data in your browser without cookies, in what is called local
            storage. The Aegis pages don't need any of it, but they share a website with the rest of Anoneurx. If you
            have used those areas, these entries may already be in your browser and can be read when you visit Aegis:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 pr-4 font-semibold text-white">Name</th>
                  <th className="text-left py-3 pr-4 font-semibold text-white">Purpose</th>
                  <th className="text-left py-3 font-semibold text-white">Duration</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                <tr className="border-b border-white/5">
                  <td className="py-3 pr-4 font-mono text-xs">user, authToken</td>
                  <td className="py-3 pr-4">Keep you signed in to your Anoneurx account</td>
                  <td className="py-3">Until you sign out</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-3 pr-4 font-mono text-xs">notificationSoundEnabled</td>
                  <td className="py-3 pr-4">Remembers whether notification sounds are on</td>
                  <td className="py-3">Until you clear it</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-3 pr-4 font-mono text-xs">anoneurx-lab-theme</td>
                  <td className="py-3 pr-4">Remembers your light or dark theme on Anoneurx Lab</td>
                  <td className="py-3">Until you clear it</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      ),
    },
    {
      id: "third-parties",
      title: "3. Third-Party Services",
      content: (
        <p>
          Our pages are hosted on GitHub Pages and load typefaces from Google Fonts and CDNFonts. None of them
          sets a cookie through the Aegis pages, but each receives your IP address and browser details when your browser contacts them. The{" "}
          <A to="/privacy/aegis">Aegis Privacy Policy</A> covers this.
        </p>
      ),
    },
    {
      id: "aegis-app",
      title: "4. The Aegis Application",
      content: (
        <p>
          The Aegis application is not available yet. When it opens, it will need an essential cookie or similar storage
          to keep you signed in. We will list it here before launch, and we will ask for your consent before using
          anything that isn't essential.
        </p>
      ),
    },
    {
      id: "control",
      title: "5. How to Control Storage",
      content: (
        <>
          <p>
            To change your choice, open "Cookie settings" in the website footer. Optional cookies stay off unless you
            allow them.
          </p>
          <p>You can view, delete or block cookies and stored site data in your browser settings:</p>
          <List>
            <li><strong>Chrome and Edge:</strong> Settings, then search for "site data"</li>
            <li><strong>Firefox:</strong> Settings → Privacy &amp; Security → Cookies and Site Data</li>
            <li><strong>Safari:</strong> Settings → Privacy → Manage Website Data</li>
          </List>
          <p>
            If you block or clear storage, we will ask for your cookie choice again and you will be signed out of other
            Anoneurx areas.
          </p>
        </>
      ),
    },
    {
      id: "changes",
      title: "6. Changes and Contact",
      content: (
        <p>
          If what we store changes, we will update this page and the date at the top. Questions are welcome at{" "}
          <Mail address="privacy@anoneurx.com" />.
        </p>
      ),
    },
  ],

  /* ================================================================ TERMS */
  terms: [
    {
      id: "acceptance",
      title: "1. About These Terms",
      content: (
        <>
          <p>
            These terms apply to Aegis, a product of Anoneurx, including its pages on anoneurx.com and the early access
            programme. By using Aegis you agree to them. If you use Aegis for an organisation, you confirm that you are
            allowed to accept these terms for it.
          </p>
          <p>
            They add to the general <A to="/terms">Anoneurx Terms of Service</A>. If the two conflict about Aegis, these
            terms apply. If you sign a separate agreement with us, that agreement comes first.
          </p>
          {IN_DEVELOPMENT}
        </>
      ),
    },
    {
      id: "early-access",
      title: "2. Early Access",
      content: (
        <List>
          <li>Asking for early access does not guarantee a place.</li>
          <li>Early access software is unfinished. Features may change, stop working or be removed.</li>
          <li>Don't make Aegis your only security control, and keep your own backups.</li>
          <li>You can leave the programme, and withdraw any access you gave us, at any time.</li>
        </List>
      ),
    },
    {
      id: "authorisation",
      title: "3. Authorised Testing Only",
      content: (
        <>
          <p>
            You may use Aegis only on code, applications and systems that you own or have clear permission to test. You
            are responsible for getting that permission, including from your hosting provider where it is needed.
          </p>
          <p>You must not use Aegis to:</p>
          <List>
            <li>scan, probe or attack systems without permission,</li>
            <li>exploit a vulnerability beyond what you are authorised to do,</li>
            <li>disrupt a service or access other people's data,</li>
            <li>break the law or help someone else break it.</li>
          </List>
          <p>We may suspend access immediately if we believe these rules are being broken.</p>
        </>
      ),
    },
    {
      id: "findings",
      title: "4. Findings and AI Output",
      content: (
        <>
          <p>
            Security analysis is never complete. Aegis can miss real vulnerabilities and can report problems that aren't
            real. A clean result does not mean a system is secure.
          </p>
          <p>
            Explanations and fixes suggested by AI can be wrong. Review and test every suggestion before you use it.
            The decision to change your code or systems is yours.
          </p>
        </>
      ),
    },
    {
      id: "your-content",
      title: "5. Your Code and Data",
      content: (
        <p>
          You keep all rights to your code, data and findings. You give us permission to process them only to provide
          Aegis to you. The <A to="/privacy/aegis">Aegis Privacy Policy</A> explains how we handle them.
        </p>
      ),
    },
    {
      id: "our-content",
      title: "6. Our Rights",
      content: (
        <p>
          Aegis, its name, design and software belong to Anoneurx, except for open-source components, which keep their
          own licences. If you send us feedback, we may use it without owing you anything.
        </p>
      ),
    },
    {
      id: "vulnerability-reports",
      title: "7. Reporting Vulnerabilities in Aegis",
      content: (
        <p>
          If you find a security problem in Aegis, write to <Mail address="security@anoneurx.com" />. Please give us a
          reasonable chance to fix it before you publish it, use only your own accounts and data, and don't disrupt the
          service.
        </p>
      ),
    },
    {
      id: "fees",
      title: "8. Fees",
      content: (
        <p>
          Aegis has no published prices. We will not charge you unless you have agreed to the price in writing first.
        </p>
      ),
    },
    {
      id: "liability",
      title: "9. Warranties and Liability",
      content: (
        <>
          <p>
            Aegis is provided "as is", without warranties of any kind, as far as the law allows. We do not promise that
            it will find every vulnerability, prevent attacks or run without interruption.
          </p>
          <p>
            The limitation of liability in the general <A to="/terms">Anoneurx Terms of Service</A> also applies to
            Aegis. Nothing in these terms limits liability that cannot be limited by law.
          </p>
        </>
      ),
    },
    {
      id: "changes",
      title: "10. Changes and Contact",
      content: (
        <>
          <p>
            We will update these terms as Aegis develops, and change the date at the top when we do. If you are in early
            access, we will tell you about important changes before they apply.
          </p>
          <p>
            Questions: <Mail address="support@anoneurx.com" />. See also the{" "}
            <A to="/cookies/aegis">Aegis Cookie Policy</A>.
          </p>
        </>
      ),
    },
  ],
};
