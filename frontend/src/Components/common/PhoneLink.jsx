import trackEvent from "../../utils/trackEvent";
import { getPhone } from "../../utils/contactDetails";

// Render this only after a form was sent. `place` tells Google Analytics where it was tapped.
const PhoneLink = ({ phone = "sales", place, label = "", className = "text-decoration-none text-reset" }) => {
  const { text, href } = getPhone(phone);
  return (
    <a href={href} className={className} onClick={() => trackEvent("phone_call_click", { link_location: place, phone_line: phone })}>
      {label}{text}
    </a>
  );
};

export default PhoneLink;
