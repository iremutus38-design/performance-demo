// src/lib/data.js

// 2 saniye bekleyen sahte profil verisi
export async function getProfile() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return { name: "Ahmet", id: 1 };
}

// 3 saniye bekleyen sahte post verisi
export async function getPosts() {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return [{ id: 1, title: "Next.js Performans Rehberi" }];
}

// Preload için tetikleyici
export const preloadPosts = () => {
  void getPosts();
};



