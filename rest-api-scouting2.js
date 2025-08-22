/*
 * Посылаем различные http-запросы к адресу URL
 * (соответствующему конечной точке API),
 * чтобы определить, какие из них соответствуют
 * данной конечной точке.
 */
const discoverHTTPVerbs = function (url) {
  const verbs = ["POST", "GET", "PUT", "PATCH", "DELETE"];
  const promises = [];
  verbs.forEach((verb) => {
    const promise = new Promise((resolve) => {
      // Создаем контроллер для отмены запроса
      const controller = new AbortController();

      // Таймаут через 1 секунду
      const timeoutId = setTimeout(() => {
        controller.abort();
        resolve({ verb: verb, status: -1 });
      }, 1000);

      // Настройки для fetch
      const options = {
        method: verb,
        headers: {
          "Content-type": "application/x-www-form-urlencoded",
        },
        signal: controller.signal,
      };

      // Отправляем запрос
      fetch(url, options)
        .then((response) => {
          clearTimeout(timeoutId);
          resolve({ verb: verb, status: response.status });
        })
        .catch((error) => {
          clearTimeout(timeoutId);
          resolve({ verb: verb, status: -1 });
        });
    });
    // добавляем объект promise в массив promises
    promises.push(promise);
  });
  /*
   * После перебора всех методов выводим результаты
   * и соответствующие им промисы в консоль. */
  Promise.all(promises).then(function (values) {
    console.log(values);
  });
};
discoverHTTPVerbs("https://new.lbch.ru/");
