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
      const controller = new AbortController();
      const timeoutId = setTimeout(() => {
        controller.abort();
        return resolve({ verb: verb, status: -1 });
      }, 1000);

      const options = {
        method: verb,
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        signal: controller.signal,
      };

      // Не отправляем тело для GET-запроса
      if (verb !== "GET") {
        options.body = "";
      }

      // инициируем http-запрос
      fetch(url, options)
        .then((response) => {
          clearTimeout(timeoutId);
          return resolve({ verb: verb, status: response.status });
        })
        .catch((error) => {
          // Если запрос был прерван по таймауту — уже зарезолвили выше
          if (error && error.name === "AbortError") {
            return;
          }
          clearTimeout(timeoutId);
          return resolve({ verb: verb, status: -1 });
        });
    });
    // добавляем объект promise в массив promises
    promises.push(promise);
  });
  /*
   * После перебора всех методов выводим результаты
   * и соответствующие им промисы в ко
   *  */
  Promise.all(promises).then(function (values) {
    console.log(values);
  });
};
discoverHTTPVerbs("https://new.lbch.ru/");
