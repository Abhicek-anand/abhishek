const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

// Sends an email to admin when a new teacher registers.
// NOTE: This uses SendGrid or other provider and is a placeholder.
exports.onTeacherCreated = functions.firestore.document('teachers/{tid}').onCreate(async (snap, context) => {
  const teacher = snap.data();
  console.log('New teacher registered:', teacher.email);
  // TODO: integrate SendGrid or similar to send email to admin.
  return null;
});
