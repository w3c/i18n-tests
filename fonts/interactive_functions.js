function setLanguage (value) { 
tests = document.querySelectorAll('.test')
for (let i=0;i<tests.length;i++) { tests[i].lang = value }
document.getElementById('language').value = value
}


function setFont (value) {
tests = document.querySelectorAll('.test')
for (let i=0;i<tests.length;i++) { tests[i].style.fontFamily = value }
}



function setFontSize (value) {
tests = document.querySelectorAll('.test')
for (let i=0;i<tests.length;i++) tests[i].style.fontSize = value+'px'
document.getElementById('sizeOfFont').textContent = value
}


// The interactive tests render arbitrary HTML, including markup supplied via
// the ?text= URL parameter. Markup that arrives from a URL must not be able to
// run script on this origin, so scripts, event handler attributes and URLs
// with a script-bearing scheme are removed before the markup is inserted.
// Anything that is removed is reported back, so that authors are not left
// wondering why an element or attribute had no effect.
function sanitizeHTML (markup) {
const blockedElements = new Set(['applet', 'base', 'embed', 'frame', 'frameset', 'iframe', 'link', 'math', 'meta', 'noembed', 'noframes', 'noscript', 'object', 'plaintext', 'script', 'style', 'svg', 'template', 'title', 'xmp'])
const urlAttributes = new Set(['action', 'background', 'cite', 'data', 'dynsrc', 'formaction', 'href', 'longdesc', 'lowsrc', 'poster', 'src', 'xlink:href'])
const safeSchemes = new Set(['http', 'https', 'mailto', 'tel'])
const removed = new Set()
const doc = new DOMParser().parseFromString(String(markup), 'text/html')
if (!doc.body) return {content: document.createDocumentFragment(), removed: ['<frameset> element']} // e.g. a frameset document
const elements = Array.from(doc.body.querySelectorAll('*'))
for (const element of elements) {
    if (!doc.body.contains(element)) continue // inside an element that was already removed
    if (blockedElements.has(element.localName.toLowerCase())) {
        removed.add('<' + element.localName.toLowerCase() + '> element')
        element.remove()
        continue
        }
    for (const attribute of Array.from(element.attributes)) {
        const name = attribute.name.toLowerCase()
        if (name.startsWith('on') || name === 'srcdoc' || name === 'srcset' || name === 'imagesrcset' || name === 'ping') {
            removed.add(name + ' attribute')
            element.removeAttribute(attribute.name)
            continue
            }
        if (urlAttributes.has(name) && !isSafeURL(attribute.value, safeSchemes)) {
            removed.add(name + ' attribute (unsafe URL)')
            element.removeAttribute(attribute.name)
            }
        }
    }
return {content: doc.body, removed: Array.from(removed)}
}


function isSafeURL (value, safeSchemes) {
// The URL parser ignores control characters and whitespace, so strip them
// too before looking for a scheme (e.g. "java\tscript:").
const url = value.replace(/[\u0000-\u0020\u007f]/g, '').toLowerCase()
const scheme = url.match(/^([a-z][a-z0-9+.-]*):/)
return !scheme || safeSchemes.has(scheme[1])
}


// Show an on-page notice when sanitisation removes something, rather than
// leaving the user to wonder why their markup had no effect. An inline notice
// is used instead of alert(), because exploratory/index.html calls setText()
// continuously while the user types.
function showSanitizerNotice (removed) {
const existing = document.getElementById('sanitizer_notice')
if (existing) existing.remove()
if (!removed.length || !document.body) return
const notice = document.createElement('div')
notice.id = 'sanitizer_notice'
notice.setAttribute('role', 'alert')
notice.style.cssText = 'margin: 1rem 2%; padding: .75rem 1rem; border: 2px solid #a00; border-radius: .25rem; background: #fff4f4; color: #300; line-height: 1.4;'
const summary = document.createElement('strong')
summary.textContent = 'Some markup was removed for safety: '
notice.appendChild(summary)
notice.appendChild(document.createTextNode(removed.join(', ') + '.'))
const explanation = document.createElement('p')
explanation.style.margin = '.5rem 0 0'
explanation.textContent = 'Markup entered here cannot include scripts or embedded content such as iframes; event handler attributes and URLs that run script are also blocked.'
notice.appendChild(explanation)
const input = document.getElementById('in')
const inputArea = input ? input.parentNode : null
if (inputArea && inputArea !== document.body && inputArea.parentNode) {
    inputArea.parentNode.insertBefore(notice, inputArea.nextSibling)
    }
else {
    document.body.insertBefore(notice, document.body.firstChild)
    }
}


function setText (value) {
const result = sanitizeHTML(value)
const ids = ['test', 'normal', 'textarea', 'html']
for (const id of ids) {
    const target = document.getElementById(id)
    if (!target) continue
    const fragment = document.createDocumentFragment()
    for (const node of Array.from(result.content.childNodes)) fragment.appendChild(document.importNode(node, true))
    while (target.firstChild) target.removeChild(target.firstChild)
    target.appendChild(fragment)
    }
showSanitizerNotice(result.removed)
}


function setBoxWidth (value) {
document.getElementById('wSizeIndicator').textContent = value
tests = document.querySelectorAll('.test')
for (let i=0;i<tests.length;i++) tests[i].style.width = value+'px'
}


function setBoxHeight (value) {
document.getElementById('vSizeIndicator').textContent = Math.floor(value)
tests = document.querySelectorAll('.test')
for (let i=0;i<tests.length;i++) tests[i].style.height = value+'px'
}



