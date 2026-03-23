export const fetchMetalPrice = (metal) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // simulate random error (for testing)
      const shouldFail = Math.random() < 0.1;

      if (shouldFail) {
        reject("Failed to fetch data");
      } else {
        resolve({
          name: metal,
          price: Math.floor(Math.random() * 5000) + 50,
          open: Math.floor(Math.random() * 5000),
          close: Math.floor(Math.random() * 5000),
          time: new Date().toLocaleTimeString(),
          date: new Date().toDateString(),
        });
      }
    }, 1000 + Math.random() * 1000); // random delay
  });
};