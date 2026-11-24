import { Link } from "react-router-dom";
import "./legal.css";

const PRIVACY_EMAIL = "privacy@codexng.com";

/**
 * The text of the XVS terms of use, sections 1 to 12, shown at /terms.
 *
 * It renders inside LegalPage's own heading and sits in a `.legal-doc` block so
 * the headings and lists pick up the shared legal styles.
 */
export default function TermsOfUse() {
  return (
    <div className="legal-doc">
      <h2>1. These terms</h2>
      <p>
        These terms apply to everyone who uses XVS: a school's staff, pupils and parents, and Code X staff. By
        activating your account you agree to them. A school's use of XVS is also covered by its own agreement with Code
        X Limited; where that agreement and these terms differ, the school's agreement wins.
      </p>

      <h2>2. Your account</h2>
      <ul>
        <li>
          Your school, or Code X for its own staff, creates your account and sends you an invitation. Only the person
          invited may activate and use it.
        </li>
        <li>
          Keep your password, your authenticator app and your backup codes to yourself. Tell your school at once if you
          think someone else has used your account.
        </li>
        <li>You are responsible for what is done with your account until you report it.</li>
        <li>
          A pupil's account is given by their school, with a parent's or guardian's consent where the law requires it.
        </li>
      </ul>

      <h2>3. Using XVS</h2>
      <p>
        You may use XVS only for your school's purposes, or, as a parent or pupil, for your own or your child's
        schooling. You must not:
      </p>
      <ul>
        <li>look at or try to reach records you have not been given access to;</li>
        <li>share another person's records, photos or messages outside XVS without the right to;</li>
        <li>upload anything unlawful, abusive, or that you have no right to share;</li>
        <li>try to break, overload, copy or get around the security of XVS;</li>
        <li>use XVS to send unsolicited messages or advertising.</li>
      </ul>

      <h2>4. Your school's responsibilities</h2>
      <p>
        Your school decides what it records about you and who at the school can see it, and answers for the accuracy of
        what it records. Questions about your records, results, fees or account go to your school first.
      </p>

      <h2>5. Fees and payments</h2>
      <p>
        Fees are owed to your school, not to Code X. Payments made in XVS are taken by Paystack and paid to the school;
        card details are entered only on Paystack's page. Refunds and fee disputes are between you and your school,
        which can record a refund in XVS.
      </p>

      <h2>6. Availability</h2>
      <p>
        We work to keep XVS available and your data safe. XVS may be unavailable at times for maintenance or for
        reasons outside our control. We do not promise that it will always be available or free of errors.
      </p>

      <h2>7. Ending your use</h2>
      <p>
        A parent can close their sign-in from the parent app at any time; a pupil can ask their school to close theirs;
        staff accounts are closed by their school. A school or Code X may suspend or close an account that breaks these
        terms or puts others at risk. Closing an account ends the sign-in; your school decides what happens to its
        records about you, as the <Link to="/privacy">privacy policy</Link> explains.
      </p>

      <h2>8. Ownership</h2>
      <p>
        Code X Limited owns XVS, its software and its design. Your school owns its records. You keep any rights in what
        you upload, and allow your school and Code X to store and show it within XVS for the purposes above.
      </p>

      <h2>9. Liability</h2>
      <p>
        Nothing in these terms limits liability that the law does not allow to be limited. Otherwise, Code X is not
        liable for indirect or consequential loss.
      </p>

      <h2>10. Changes</h2>
      <p>
        We may change these terms. We will post the new version here with its date, and ask you to accept it in the app
        before a significant change applies to you.
      </p>

      <h2>11. Law</h2>
      <p>
        These terms are governed by the laws of the Federal Republic of Nigeria, and the courts of Lagos State have
        jurisdiction.
      </p>

      <h2>12. Contact</h2>
      <p>
        Code X Limited, 21 Road, S Close, Festac, Lagos. <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>, or
        your school.
      </p>
    </div>
  );
}
