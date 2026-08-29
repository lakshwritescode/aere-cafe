import { Contact } from '../models/Contact.js';
import { getDbStatus } from '../config/db.js';

let memoryContacts = [];

// @desc    Submit contact inquiry or newsletter
// @route   POST /api/contact
export const createContact = async (req, res, next) => {
  try {
    const { name, email, subject, message, type } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: 'Email address is required.' });
    }

    const contactData = {
      name: name || 'Valued Guest',
      email,
      subject: subject || (type === 'newsletter' ? 'Newsletter Subscription' : 'General Inquiry'),
      message: message || (type === 'newsletter' ? 'Subscribed to AERÉ Journal' : 'No message provided'),
      type: type || 'inquiry',
      createdAt: new Date(),
    };

    if (getDbStatus()) {
      const contact = await Contact.create(contactData);
      return res.status(201).json({
        success: true,
        message: type === 'newsletter'
          ? 'Welcome to the AERÉ Journal. Expect slow coffee stories and seasonal roasts.'
          : 'Thank you for reaching out. We will get back to you shortly.',
        data: contact,
      });
    }

    const memContact = { ...contactData, _id: `mem_contact_${Date.now()}` };
    memoryContacts.unshift(memContact);

    return res.status(201).json({
      success: true,
      message: type === 'newsletter'
        ? 'Welcome to the AERÉ Journal. Expect slow coffee stories and seasonal roasts.'
        : 'Thank you for reaching out. We will get back to you shortly.',
      data: memContact,
    });
  } catch (error) {
    next(error);
  }
};

