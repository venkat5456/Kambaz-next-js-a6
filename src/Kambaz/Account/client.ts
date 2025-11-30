import axios from "axios";

export const REMOTE_SERVER = import.meta.env.VITE_REMOTE_SERVER;
export const USERS_API = `${REMOTE_SERVER}/api/users`;
export const COURSES_API = `${REMOTE_SERVER}/api/courses`;

const axiosWithCredentials = axios.create({
  withCredentials: true,
});

// ----------------------
// Authentication
// ----------------------
export const signin = async (credentials: any) => {
  const { data } = await axiosWithCredentials.post(
    `${USERS_API}/signin`,
    credentials
  );
  return data;
};

export const signout = async () => {
  const { data } = await axiosWithCredentials.post(`${USERS_API}/signout`);
  return data;
};

export const profile = async () => {
  const { data } = await axiosWithCredentials.post(`${USERS_API}/profile`);
  return data;
};

// ----------------------
// Signup
// ----------------------
export const signup = async (user: any) => {
  if (!user.username?.trim()) throw new Error("Username is required");
  if (!user.firstName?.trim()) throw new Error("First name is required");

  const { data } = await axiosWithCredentials.post(`${USERS_API}/signup`, user);
  return data;
};

// ----------------------
// Users
// ----------------------
export const updateUser = async (user: any) => {
  if (!user.username?.trim()) {
    throw new Error("Username cannot be empty");
  }

  const { data } = await axiosWithCredentials.put(
    `${USERS_API}/${user._id}`,
    user
  );
  return data;
};

export const findAllUsers = async () => {
  const { data } = await axiosWithCredentials.get(USERS_API, {
    headers: { "Cache-Control": "no-cache" },
  });

  return data.filter(
    (u: any) => u.username?.trim() && u.firstName?.trim()
  );
};

export const findUsersByRole = async (role: string) => {
  const { data } = await axiosWithCredentials.get(
    `${USERS_API}?role=${role}`,
    {
      headers: { "Cache-Control": "no-cache" },
    }
  );
  return data;
};

export const findUsersByPartialName = async (name: string) => {
  const { data } = await axiosWithCredentials.get(`${USERS_API}?name=${name}`);
  return data;
};

export const findUserById = async (id: string) => {
  const { data } = await axiosWithCredentials.get(`${USERS_API}/${id}`);
  return data;
};

export const deleteUser = async (userId: string) => {
  const { data } = await axiosWithCredentials.delete(
    `${USERS_API}/${userId}`
  );
  return data;
};

export const createUser = async (user: any) => {
  const { data } = await axiosWithCredentials.post(USERS_API, user);
  return data;
};

// ----------------------
// Courses
// ----------------------
export const findMyCourses = async () => {
  const { data } = await axiosWithCredentials.get(
    `${USERS_API}/current/courses`
  );
  return data;
};

export const createCourse = async (course: any) => {
  const { data } = await axiosWithCredentials.post(COURSES_API, course);
  return data;
};
