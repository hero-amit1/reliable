import React from 'react';
import { MessageCircle } from 'lucide-react';

function FloatingWhatsApp() {
    const whatsappNumber = '9779800000000';
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hello%20Reliable%20Home%20Appliances,%20I%20need%20help%20with%20my%20appliance.`;

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-2xl shadow-slate-900/20 transition hover:bg-[#1ebe57]"
        >
            <MessageCircle size={18} />
            <span className="hidden sm:inline-block font-semibold">WhatsApp</span>
        </a>
    );
}

export default FloatingWhatsApp;
