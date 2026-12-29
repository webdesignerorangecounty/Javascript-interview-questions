function maskEmail(email) {
  const [user, domain] = String(email).split('@');
  if (!domain) return email;
  if (user.length <= 2) return user[0] + '*@' + domain;
  return (
    user[0] + '*'.repeat(user.length - 2) + user[user.length - 1] + '@' + domain
  );
}

module.exports = { maskEmail };
