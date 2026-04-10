export const saveUser = (userData, remember = false) => {
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem('loggedInUser', JSON.stringify(userData));
};

export const getUser = () => {
  const data = sessionStorage.getItem('loggedInUser') || localStorage.getItem('loggedInUser');
  return data ? JSON.parse(data) : null;
};

export const clearUser = () => {
  sessionStorage.removeItem('loggedInUser');
  localStorage.removeItem('loggedInUser');
};
