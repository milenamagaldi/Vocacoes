chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.type === 'PERFORM_ACTION') {
        performSomeAction(message.payload);
        // Do not call sendResponse and do not return true
      }
    });