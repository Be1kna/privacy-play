import { ReactNode } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 modal-backdrop flex items-center justify-center z-50">
      <div className="bg-card rounded-lg border border-border p-6 max-w-md mx-4 max-h-96 overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">{title}</h3>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
            data-testid="button-close-modal"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="text-sm text-muted-foreground space-y-3">
          {children}
        </div>
      </div>
    </div>
  );
}

export function PrivacyPolicyContent() {
  return (
    <>
      <p>This is an educational cybersecurity training application.</p>
      <p><strong>Data Collection:</strong> No personal information, camera data, location data, or payment information is permanently stored.</p>
      <p><strong>Temporary Storage:</strong> Camera images and location data are stored temporarily in your browser's memory for educational purposes only.</p>
      <p><strong>Purpose:</strong> All interactions are designed to teach cybersecurity awareness and safe online practices.</p>
      <p><strong>Security:</strong> This application is for educational demonstration only. No real payments are processed.</p>
    </>
  );
}

export function TermsOfUseContent() {
  return (
    <>
      <p><strong>Educational Purpose:</strong> This application is designed solely for cybersecurity education and awareness training.</p>
      <p><strong>No Real Transactions:</strong> No actual payments are processed. All payment forms are for educational demonstration only.</p>
      <p><strong>Data Safety:</strong> No personal, financial, or biometric data is transmitted or permanently stored.</p>
      <p><strong>Learning Objectives:</strong> Users will learn about password security, permission awareness, and phishing prevention.</p>
      <p><strong>Liability:</strong> This is a safe, educational environment with no real security risks.</p>
    </>
  );
}

export function ContactContent() {
  return (
    <>
      <div className="flex items-center space-x-3">
        <i className="fas fa-envelope text-primary"></i>
        <span>cybersec.learn@example.com</span>
      </div>
      <div className="flex items-center space-x-3">
        <i className="fas fa-phone text-primary"></i>
        <span>+1 (555) 123-4567</span>
      </div>
      <div className="flex items-center space-x-3">
        <i className="fas fa-globe text-primary"></i>
        <span>www.cyberseclearn.example.com</span>
      </div>
      <div className="pt-3 border-t border-border">
        <p className="text-muted-foreground text-xs">Educational project for cybersecurity awareness training</p>
      </div>
    </>
  );
}
