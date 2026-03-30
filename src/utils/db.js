// 数据库工具类
class DiaryDB {
  constructor() {
    this.dbName = 'TimeCapsuleDB';
    this.version = 1;
    this.db = null;
  }

  // 打开数据库
  async open() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        
        // 创建日记存储对象
        if (!db.objectStoreNames.contains('diaries')) {
          const store = db.createObjectStore('diaries', { keyPath: 'id' });
          store.createIndex('date', 'date', { unique: false });
          store.createIndex('mood', 'mood', { unique: false });
        }

        // 创建图片存储对象（单独存储图片）
        if (!db.objectStoreNames.contains('images')) {
          const imageStore = db.createObjectStore('images', { keyPath: 'id' });
          imageStore.createIndex('diaryId', 'diaryId', { unique: false });
        }
      };
    });
  }

  // 保存日记
  async saveDiary(diaryData) {
    if (!this.db) await this.open();

    const transaction = this.db.transaction(['diaries', 'images'], 'readwrite');
    const diaryStore = transaction.objectStore('diaries');
    const imageStore = transaction.objectStore('images');

    // 保存日记主记录
    await new Promise((resolve, reject) => {
      const request = diaryStore.put(diaryData);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });

    // 单独保存图片（如果日记有图片）
    if (diaryData.images && diaryData.images.length > 0) {
      for (let i = 0; i < diaryData.images.length; i++) {
        const image = diaryData.images[i];
        const imageData = {
          id: `${diaryData.id}_img_${i}`,
          diaryId: diaryData.id,
          url: image.url,
          name: image.name,
          index: i
        };
        
        await new Promise((resolve, reject) => {
          const request = imageStore.put(imageData);
          request.onsuccess = () => resolve();
          request.onerror = () => reject(request.error);
        });
      }
    }

    return diaryData.id;
  }

  // 获取所有日记
  async getAllDiaries() {
    if (!this.db) await this.open();

    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['diaries'], 'readonly');
      const store = transaction.objectStore('diaries');
      const request = store.getAll();

      request.onsuccess = () => {
        const diaries = request.result || [];
        // 按日期倒序排序
        diaries.sort((a, b) => new Date(b.date) - new Date(a.date));
        resolve(diaries);
      };
      request.onerror = () => reject(request.error);
    });
  }

  // 获取日记的所有图片
  async getDiaryImages(diaryId) {
    if (!this.db) await this.open();

    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['images'], 'readonly');
      const store = transaction.objectStore('images');
      const index = store.index('diaryId');
      const request = index.getAll(diaryId);

      request.onsuccess = () => {
        const images = request.result || [];
        // 按索引排序
        images.sort((a, b) => a.index - b.index);
        resolve(images);
      };
      request.onerror = () => reject(request.error);
    });
  }

  // 删除日记
  async deleteDiary(diaryId) {
    if (!this.db) await this.open();

    const transaction = this.db.transaction(['diaries', 'images'], 'readwrite');
    
    // 删除日记主记录
    await new Promise((resolve, reject) => {
      const request = transaction.objectStore('diaries').delete(diaryId);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });

    // 删除关联的图片
    const imageStore = transaction.objectStore('images');
    const index = imageStore.index('diaryId');
    const images = await new Promise((resolve) => {
      const request = index.getAll(diaryId);
      request.onsuccess = () => resolve(request.result);
    });

    for (const image of images) {
      await new Promise((resolve, reject) => {
        const request = imageStore.delete(image.id);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });
    }
  }

  // 获取存储使用情况
  async getStorageInfo() {
    if (!this.db) await this.open();

    const diaries = await this.getAllDiaries();
    let totalSize = 0;
    let imageCount = 0;

    for (const diary of diaries) {
      if (diary.images) {
        imageCount += diary.images.length;
        diary.images.forEach(img => {
          // 估算图片大小（base64字符串长度 * 0.75 约等于字节数）
          totalSize += img.url ? img.url.length * 0.75 : 0;
        });
      }
    }

    return {
      diaryCount: diaries.length,
      imageCount,
      totalSizeMB: (totalSize / (1024 * 1024)).toFixed(2)
    };
  }
}

export default new DiaryDB();