/*Sıralı yöntem 3+2 saniye bekleme süresi

import { getProfile, getPosts } from "@/lib/data";

export default async function Page() {
  const startTime = Date.now();
  
  const profile = await getProfile(); // 2 saniye bekle
  const posts = await getPosts();     // Sonra 3 saniye daha bekle
  
  const duration = (Date.now() - startTime) / 1000;

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Sequential (Sıralı)</h1>
      <p>Yükleme Süresi: <span className="text-red-500 font-mono">{duration}s</span></p>
    </div>
  );
}*/


/*Paralel routes sadece 3 saniye bekletiyor 
import { getProfile, getPosts } from "@/lib/data";

export default async function Page() {
  const startTime = Date.now();
  
  // --- PARALEL FETCH BAŞLIYOR ---
  // await kullanmadan fonksiyonları çağırıyoruz, yani ikisini de aynı anda tetikliyoruz.
  const profilePromise = getProfile();
  const postsPromise = getPosts();

  // İkisi de bitene kadar bekliyoruz.
  // Promise.all sayesinde toplam süre en yavaş olanın (3s) süresi kadar olacak.
  const [profile, posts] = await Promise.all([profilePromise, postsPromise]);
  
  const duration = (Date.now() - startTime) / 1000;

  return (
    <div className="p-10 font-sans">
      <h1 className="text-2xl font-bold text-green-600">Parallel (Paralel) Senaryo</h1>
      <p className="mt-4 text-lg">Kullanıcı: <b>{profile.name}</b></p>
      <p className="text-lg">Post Sayısı: <b>{posts.length}</b></p>
      
      <div className="mt-8 p-4 bg-green-100 rounded-lg">
        <p className="text-xl">Yükleme Süresi: <span className="font-mono font-bold">{duration.toFixed(3)}s</span></p>
      </div>
      
      <p className="mt-4 text-sm text-gray-500 italic">
        * Farkı gördün mü? Sıralı yöntemde 5s beklerken, şimdi sadece 3s bekledin!
      </p>
    </div>
  );
}*/


//Preload Pattern ile önden haber verilir.
import { getProfile, preloadPosts } from "@/lib/data";
import Posts from "@/components/Posts";

export default async function Page() {
  const startTime = Date.now();

  // 1. DİKKAT: Burada veriyi 'await' etmiyoruz, sadece yola çıkarıyoruz!
  preloadPosts(); 

  // 2. Profili çekiyoruz (2 saniye)
  const profile = await getProfile();

  const duration = (Date.now() - startTime) / 1000;

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold text-purple-600 mb-6">Preload Pattern Testi</h1>
      
      <div className="p-6 bg-gray-100 rounded-xl">
        <p className="text-lg">Kullanıcı: <b>{profile.name}</b></p>
        <p className="text-sm text-gray-500 italic">Profil çekilirken arka planda Postlar da yüklenmeye başladı...</p>
        
        {/* 3. Alt bileşeni çağırıyoruz */}
        <Posts />
      </div>

      <p className="mt-6 font-mono font-bold text-xl">
        Ana Sayfa Render Süresi: {duration.toFixed(3)}s
      </p>
    </main>
  );
}