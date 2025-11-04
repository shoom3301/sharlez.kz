import './styles.css';

interface CTAButtonProps {
  message: string;
  className?: string;
  children: React.ReactNode;
}

export default function CTAButton({ message, className = '', children }: CTAButtonProps) {
  const phoneNumber = '77477400000';
  const encodedMessage = encodeURIComponent(message);
  const whatsappLink = `https://api.whatsapp.com/send/?phone=${phoneNumber}&text=${encodedMessage}&type=phone_number&app_absent=0`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className={`cta-button ${className}`}
    >
      {children}
    </a>
  );
}
