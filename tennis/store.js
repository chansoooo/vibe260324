// 페이지가 쓰는 저장소를 Firebase Firestore에 연결합니다.
{
  const CDN = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const limit = p => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 10000))]);
  const connect = async () => {
    if (!window.FIREBASE_CONFIG) return null;
    const [{ initializeApp }, f] = await Promise.all([import(CDN + 'firebase-app.js'), import(CDN + 'firebase-firestore.js')]);
    const fs = f.getFirestore(initializeApp(window.FIREBASE_CONFIG));
    const wrap = ref => ({
      id: ref.id,
      set: d => limit(f.setDoc(ref, d)),
      update: d => limit(f.updateDoc(ref, d)),
      delete: () => limit(f.deleteDoc(ref)),
    });
    return {
      doc: path => wrap(f.doc(fs, path)),
      collection: name => ({
        doc: () => wrap(f.doc(f.collection(fs, name))),
        onSnapshot: (next, error) => f.onSnapshot(f.collection(fs, name), { includeMetadataChanges: true }, next, error),
      }),
    };
  };
  let db;
  window.claude = { use: name => name === 'db' ? (db ??= connect()) : Promise.resolve(null) };
}
