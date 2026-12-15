/* CRO Email Guard - PAUSED. Every check is switched off: nothing is removed or blocked.
   To switch the guard back on, upload the normal guard.js from CRO-Email-Guard-v1.1-FINAL-GitHub-files.zip. */
var RG_PAUSED = true;
function onNewMessageComposeHandler(event) { try { event.completed(); } catch (e) {} }
function onMessageRecipientsChangedHandler(event) { try { event.completed(); } catch (e) {} }
function onMessageSendHandler(event) { try { event.completed({ allowEvent: true }); } catch (e) {} }
if (typeof Office !== "undefined" && Office.actions && Office.actions.associate) {
  Office.actions.associate("onNewMessageComposeHandler", onNewMessageComposeHandler);
  Office.actions.associate("onMessageRecipientsChangedHandler", onMessageRecipientsChangedHandler);
  Office.actions.associate("onMessageSendHandler", onMessageSendHandler);
}
