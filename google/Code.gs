// Bind to a private Google Sheet and run setup once as its owner.
function setup() {
  const book = SpreadsheetApp.getActiveSpreadsheet()
  const sheet = book.getSheetByName('Requests') || book.insertSheet('Requests')
  if (!sheet.getLastRow()) sheet.appendRow(['Received','Name','Email','Request','Tunis slot','Notification'])
  PropertiesService.getScriptProperties().setProperties({
    book: book.getId(), inbox: Session.getEffectiveUser().getEmail()
  })
}

function requests() {
  return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('book')).getSheetByName('Requests')
}
function occupied(sheet) {
  const n = sheet.getLastRow()-1
  return n ? sheet.getRange(2,5,n,1).getDisplayValues().flat().filter(Boolean) : []
}
function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON)
}
function doGet() {
  const today = Utilities.formatDate(new Date(),'Africa/Tunis','yyyy-MM-dd')
  return json({busy:occupied(requests()).filter(s=>s>=today)})
}
function validSlot(slot, now) {
  if (!/^\d{4}-\d\d-\d\d (09|1[0-7]):(00|30)$/.test(slot)) return false
  const date = new Date(slot.replace(' ','T')+':00+01:00')
  return date>now && date-now<=93*86400000 && date.getUTCDay()%6!==0 &&
    Utilities.formatDate(date,'Africa/Tunis','yyyy-MM-dd HH:mm')===slot
}
function doPost(e) {
  const data = JSON.parse(e.postData.contents)
  const {name,email,message,slot} = data
  if (![name,email,message].every(v=>typeof v==='string' && v.trim()) ||
      name.length>100 || message.length>5000 || email.length>254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof slot!=='string' || data.trap) return json({error:'invalid'})
  const sheet = requests()
  const lock = LockService.getScriptLock()
  if (!lock.tryLock(10000)) return json({error:'retry'})
  let row
  try {
    if (slot && (!validSlot(slot,new Date()) || occupied(sheet).includes(slot))) return json({error:'taken'})
    row = sheet.getLastRow()+1
    const safe = v=>/^[\s]*[=+@-]/.test(v) ? "'"+v : v
    sheet.getRange(row,1,1,6).setNumberFormat('@').setValues([[
      new Date().toISOString(), safe(name),safe(email),safe(message),slot,'Pending'
    ]])
    SpreadsheetApp.flush()
  } finally { lock.releaseLock() }
  notifyRow(sheet,row)
  return json({ok:true})
}
function notifyRow(sheet,row) {
  const [,name,email,message,slot] = sheet.getRange(row,1,1,6).getDisplayValues()[0]
  try {
    MailApp.sendEmail({
      to: PropertiesService.getScriptProperties().getProperty('inbox'),
      subject:'D&M Green · '+(slot ? slot+' (Tunis)' : 'Contact'),
      body:[name,email,slot,message].join('\n'), replyTo:email
    })
    sheet.getRange(row,6).setValue('Sent')
  } catch (_) { sheet.getRange(row,6).setValue('Retry') }
}
function retryMail() {
  const sheet=requests()
  sheet.getDataRange().getDisplayValues().forEach((row,i)=>{
    if (row[5]==='Retry') notifyRow(sheet,i+1)
  })
}
