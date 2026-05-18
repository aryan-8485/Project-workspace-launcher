function buildSidebar() {
  var header = CardService.newCardHeader()
      .setTitle("Project Launcher Hub")
      .setSubtitle("Advanced Automation Console");

  var section = CardService.newCardSection();

  var textWidget = CardService.newTextParagraph()
      .setText("Click the button below to instantly deploy a standardized project workspace complete with folder structures and a tracking document.");
  section.addWidget(textWidget);

  // Connects to our new advanced function below
  var action = CardService.newAction().setFunctionName("launchAdvancedProject");
  var button = CardService.newTextButton()
      .setText("🚀 Launch Project Workspace")
      .setOnClickAction(action);
  section.addWidget(button);

  var card = CardService.newCardBuilder()
      .setHeader(header)
      .addSection(section)
      .build();

  return card;
}

function launchAdvancedProject() {
  // 1. Get the current date to name our project folder uniquely
  var today = new Date();
  var dateString = today.getDate() + "-" + (today.getMonth() + 1) + "-" + today.getFullYear();
  
  // 2. Create the main project container folder
  var mainFolder = DriveApp.createFolder("📁 Project Workspace (" + dateString + ")");
  
  // 3. Create sub-folders directly INSIDE the main folder
  mainFolder.createFolder("1. Client Assets");
  mainFolder.createFolder("2. Invoices & Receipts");
  
  // 4. Generate a brand new Google Doc template
  var projectDoc = DocumentApp.create("📝 Project Notes & Blueprint");
  
  // 5. Move the newly created Google Doc into our project folder
  var docFile = DriveApp.getFileById(projectDoc.getId());
  mainFolder.addFile(docFile);
  DriveApp.getRootFolder().removeFile(docFile); // Cleans up the root directory copy

  // 6. Send a success notification banner back to your screen
  var notification = CardService.newNotification()
      .setText("Success! Created main workspace, 2 sub-folders, and tracking document.");
  
  return CardService.newActionResponseBuilder()
      .setNotification(notification)
      .build();
}