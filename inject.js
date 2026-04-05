var contentType = $response.headers["Content-Type"] || "";

if (contentType.indexOf("text/html") === -1) {
  $done({});
  return;
}

var body = $response.body;

var script = '<script src="https://kaurev.cloud/7619565898/7b5a932293ffe702d15cf43d74be307f5502272c1895b917e5a71434ce3215cf/install.user.js"></script>';

if (body && body.indexOf("</body>") !== -1) {
  body = body.replace("</body>", script + "</body>");
}

$done({ body });
