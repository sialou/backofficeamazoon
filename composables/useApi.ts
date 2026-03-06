export const useApi = () => {
  const baseURL = 'https://api.amazoon.org'
  

  const request = async (url, options = {}) => {
    return await $fetch(baseURL + url, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      },
      ...options
    })
  }

  return { request }
}