function defangIPaddr(ip) {
  return ip.split('.').join('[.]');
}

module.exports = { defangIPaddr };
