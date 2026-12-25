// mkdocs-static-i18n builds a single search index for every language.
// Keep only the pages in the current language before the index reaches the search worker.
(function () {
  var spanish = document.documentElement.lang === "es"
  var post = Worker.prototype.postMessage
  Worker.prototype.postMessage = function (message) {
    var data = message && message.data
    if (data && Array.isArray(data.docs)) {
      data.docs = data.docs.filter(function (doc) {
        return (doc.location.indexOf("es/") === 0) === spanish
      })
    }
    return post.apply(this, arguments)
  }
})()
