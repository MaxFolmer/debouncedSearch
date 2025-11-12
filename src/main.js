var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
function createPostSearch(containerSelector) {
    var container = document.querySelector(containerSelector);
    if (!container) {
        throw new Error("Container with selector \"".concat(containerSelector, "\" not found"));
    }
    var input = container.querySelector('input[type="text"]');
    var button = container.querySelector('button[type="submit"]');
    var resultsList = container.querySelector('ul');
    if (!input || !button || !resultsList) {
        throw new Error('Required elements (input, button, ul) not found in container');
    }
    var timeoutId = null;
    var DEBOUNCE_DELAY = 300;
    function isPostResponse(data) {
        return Array.isArray(data) ||
            (typeof data === 'object' && data !== null && 'error' in data);
    }
    function isPostArray(data) {
        return Array.isArray(data) &&
            data.every(function (item) {
                return typeof item === 'object' &&
                    item !== null &&
                    'id' in item &&
                    'title' in item &&
                    'content' in item;
            });
    }
    function validateTitle(title) {
        return title.trim().length > 3;
    }
    function filterPosts(posts, searchTerm) {
        if (!searchTerm.trim())
            return posts;
        var normalizedSearch = searchTerm.toLowerCase().normalize();
        var keywords = normalizedSearch.split(' ')
            .filter(function (word) { return word.length > 0; })
            .map(function (word) { return word.trim(); });
        console.log('Search keywords:', keywords);
        return posts.filter(function (post) {
            var normalizedTitle = post.title.toLowerCase().normalize();
            var normalizedContent = post.content.toLowerCase().normalize();
            var found = keywords.some(function (keyword) {
                return normalizedTitle.includes(keyword) ||
                    normalizedContent.includes(keyword);
            });
            console.log("Post \"".concat(post.title, "\":"), found);
            return found;
        });
    }
    function displayResults(posts) {
        if (!resultsList) {
            console.error('Results list element not found');
            return;
        }
        resultsList.innerHTML = '';
        if (posts.length === 0) {
            var noResults = document.createElement('li');
            noResults.textContent = 'Посты не найдены';
            noResults.className = 'no-results';
            resultsList.appendChild(noResults);
            return;
        }
        posts.forEach(function (post) {
            var listItem = document.createElement('li');
            listItem.className = 'post-item';
            var title = document.createElement('h3');
            title.textContent = post.title;
            title.className = 'post-title';
            var content = document.createElement('p');
            content.textContent = post.content.length > 200
                ? post.content.substring(0, 200) + '...'
                : post.content;
            content.className = 'post-content';
            var id = document.createElement('span');
            id.textContent = "ID: ".concat(post.id);
            id.className = 'post-id';
            listItem.appendChild(title);
            listItem.appendChild(content);
            listItem.appendChild(id);
            resultsList.appendChild(listItem);
        });
    }
    function simulateFetch(searchData) {
        return __awaiter(this, void 0, void 0, function () {
            var mockPosts;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, new Promise(function (resolve) { return setTimeout(resolve, 500); })];
                    case 1:
                        _a.sent();
                        mockPosts = [
                            {
                                id: 1,
                                title: "Типизация document.querySelector",
                                content: "document.querySelector возвращает Element | null, где Element — базовый тип без специфических свойств вроде value или checked. TypeScript не может автоматически вывести точный тип элемента по селектору, потому что селектор — строка, а не метаданные. Чтобы указать ожидаемый тип, используйте generic-версию querySelector<TElement>(), где TElement — конкретный HTML-тип, например HTMLInputElement. Это заставляет TS проверять наличие свойств и методов. \n Механизм: Generic подставляет TElement в возвращаемый тип, так что если селектор вернёт null или неподходящий элемент, TS выдаст ошибку при использовании. Это лучше, чем базовый Element, где value вызовет ошибку только в runtime.\nПример: Выбор input без типизации приводит к проблемам."
                            },
                            {
                                id: 2,
                                title: "Работа с HTMLElement и EventTarget",
                                content: "\u0412\u0441\u0435 DOM-\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B \u043D\u0430\u0441\u043B\u0435\u0434\u0443\u044E\u0442 \u043E\u0442 HTMLElement, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043F\u0440\u0435\u0434\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u043E\u0431\u0449\u0438\u0435 \u0441\u0432\u043E\u0439\u0441\u0442\u0432\u0430: id, className, style, innerText, innerHTML. EventTarget \u2014 \u0435\u0449\u0451 \u0431\u043E\u043B\u0435\u0435 \u0431\u0430\u0437\u043E\u0432\u044B\u0439, \u0434\u043B\u044F addEventListener/removeEventListener. TypeScript \u0442\u0438\u043F\u0438\u0437\u0438\u0440\u0443\u0435\u0442 \u044D\u0442\u0438 \u0438\u0435\u0440\u0430\u0440\u0445\u0438\u0438, \u0442\u0430\u043A \u0447\u0442\u043E querySelector<HTMLElement> \u0434\u0430\u0451\u0442 \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0431\u0430\u0437\u043E\u0432\u044B\u043C \u043C\u0435\u0442\u043E\u0434\u0430\u043C, \u0430 \u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u044B\u0439 \u0442\u0438\u043F \u2014 \u043A \u0441\u043F\u0435\u0446\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u043C.\n        \u041C\u0435\u0445\u0430\u043D\u0438\u0437\u043C: \u041D\u0430\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u0435 \u0442\u0438\u043F\u043E\u0432 \u043E\u0442\u0440\u0430\u0436\u0430\u0435\u0442 DOM-\u0438\u0435\u0440\u0430\u0440\u0445\u0438\u044E: HTMLElement extends Element, HTMLInputElement extends HTMLElement. \u042D\u0442\u043E \u043F\u043E\u0437\u0432\u043E\u043B\u044F\u0435\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u043E\u0431\u0449\u0438\u0435 \u0441\u0432\u043E\u0439\u0441\u0442\u0432\u0430 \u0431\u0435\u0437 \u043F\u0440\u0438\u0432\u0435\u0434\u0435\u043D\u0438\u044F \u0442\u0438\u043F\u043E\u0432, \u043D\u043E \u0434\u043B\u044F value \u043D\u0443\u0436\u043D\u043E \u0443\u0442\u043E\u0447\u043D\u0438\u0442\u044C \u043F\u043E\u0434\u0442\u0438\u043F.\n        \u041F\u0440\u0438\u043C\u0435\u0440: \u041C\u0430\u043D\u0438\u043F\u0443\u043B\u044F\u0446\u0438\u0438 \u0441 div \u2014 \u0431\u0430\u0437\u043E\u0432\u044B\u0435 \u0441\u0432\u043E\u0439\u0441\u0442\u0432\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u0441\u0440\u0430\u0437\u0443."
                            },
                            {
                                id: 3,
                                title: "Типизация событий: MouseEvent, KeyboardEvent, InputEvent",
                                content: "\u0421\u043E\u0431\u044B\u0442\u0438\u044F \u0432 DOM \u2014 \u043E\u0431\u044A\u0435\u043A\u0442\u044B \u0441 \u0442\u0438\u043F\u0430\u043C\u0438 \u0432\u0440\u043E\u0434\u0435 MouseEvent \u0438\u043B\u0438 KeyboardEvent. addEventListener \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u043A\u043E\u043B\u0431\u044D\u043A \u0441 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u043E\u043C event: Event, \u043D\u043E \u0434\u043B\u044F \u0442\u043E\u0447\u043D\u043E\u0441\u0442\u0438 \u0443\u043A\u0430\u0437\u044B\u0432\u0430\u0439\u0442\u0435 \u043F\u043E\u0434\u0442\u0438\u043F. TS \u043F\u0440\u0435\u0434\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0432\u0441\u0435 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u044B\u0435 \u0442\u0438\u043F\u044B \u0441\u043E\u0431\u044B\u0442\u0438\u0439, \u0432\u043A\u043B\u044E\u0447\u0430\u044F \u0441\u0432\u043E\u0439\u0441\u0442\u0432\u0430 \u0432\u0440\u043E\u0434\u0435 clientX \u0438\u043B\u0438 key.\n        \u041C\u0435\u0445\u0430\u043D\u0438\u0437\u043C: Event \u2014 \u0431\u0430\u0437\u043E\u0432\u044B\u0439 \u0442\u0438\u043F \u0441 target: EventTarget \u0438 currentTarget: EventTarget. \u041F\u043E\u0434\u0442\u0438\u043F\u044B \u0434\u043E\u0431\u0430\u0432\u043B\u044F\u044E\u0442 \u0441\u0432\u043E\u0439\u0441\u0442\u0432\u0430: MouseEvent \u2014 clientX/Y, KeyboardEvent \u2014 key/code. Target \u0442\u0440\u0435\u0431\u0443\u0435\u0442 as, \u043F\u043E\u0442\u043E\u043C\u0443 \u0447\u0442\u043E \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043B\u044E\u0431\u044B\u043C EventTarget.\n        \u041F\u0440\u0438\u043C\u0435\u0440 MouseEvent: \u041E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0430 \u043A\u043B\u0438\u043A\u0430 \u0441 \u043A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u0430\u043C\u0438."
                            },
                            {
                                id: 4,
                                title: "Типизация форм: HTMLFormElement и FormData",
                                content: "\u0424\u043E\u0440\u043C\u044B \u0442\u0438\u043F\u0438\u0437\u0438\u0440\u0443\u044E\u0442\u0441\u044F \u043A\u0430\u043A HTMLFormElement, \u0441 \u043C\u0435\u0442\u043E\u0434\u0430\u043C\u0438 submit(), reset() \u0438 elements: HTMLCollectionOf<FormControl>. FormData \u2014 \u0443\u0442\u0438\u043B\u0438\u0442\u0430 \u0434\u043B\u044F \u0438\u0437\u0432\u043B\u0435\u0447\u0435\u043D\u0438\u044F \u0434\u0430\u043D\u043D\u044B\u0445, \u0442\u0438\u043F\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u043A\u0430\u043A \u043E\u0431\u044A\u0435\u043A\u0442 \u0441 get()/set(), \u0433\u0434\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u2014 FormDataEntryValue (string | File | null).\n        \u041C\u0435\u0445\u0430\u043D\u0438\u0437\u043C: SubmitEvent \u0438\u043C\u0435\u0435\u0442 target: HTMLFormElement, currentTarget: EventTarget. FormData \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u043E\u0440 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 form, \u0442\u0438\u043F\u0438\u0437\u0438\u0440\u0443\u044F \u043A\u043B\u044E\u0447\u0438 \u043F\u043E name \u0430\u0442\u0440\u0438\u0431\u0443\u0442\u0430\u043C.\n        \u041F\u0440\u0438\u043C\u0435\u0440 submit \u0441 preventDefault \u0438 FormData."
                            },
                            {
                                id: 5,
                                title: "Полезные советы по работе с DOM и TypeScript",
                                content: "\u0423\u0442\u043E\u0447\u043D\u0435\u043D\u0438\u0435 \u0442\u0438\u043F\u043E\u0432 \u0432 querySelector \u2014 \u043A\u043B\u044E\u0447 \u043A \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438: \u0431\u0435\u0437 <HTMLInputElement> \u0432\u044B \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u044B \u0431\u0430\u0437\u043E\u0432\u044B\u043C\u0438 \u0441\u0432\u043E\u0439\u0441\u0442\u0432\u0430\u043C\u0438 Element, \u0447\u0442\u043E \u043F\u0440\u0438\u0432\u043E\u0434\u0438\u0442 \u043A \u0447\u0430\u0441\u0442\u044B\u043C as \u0438\u043B\u0438 \u043E\u0448\u0438\u0431\u043A\u0430\u043C. \u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043D\u0430 null \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u0430, \u0442\u0430\u043A \u043A\u0430\u043A DOM \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u043D \u2014 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B \u043C\u043E\u0433\u0443\u0442 \u0434\u043E\u0431\u0430\u0432\u043B\u044F\u0442\u044C\u0441\u044F/\u0443\u0434\u0430\u043B\u044F\u0442\u044C\u0441\u044F. Non-null ! \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u0440\u0435\u0434\u043A\u043E, \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0441\u043B\u0435 \u044F\u0432\u043D\u043E\u0433\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F (createElement), \u0438\u043D\u0430\u0447\u0435 \u0440\u0438\u0441\u043A\u0443\u0435\u0442\u0435 \u043A\u0440\u0430\u0448\u0435\u043C.\n        \u0414\u043B\u044F \u0441\u043E\u0431\u044B\u0442\u0438\u0439 \u0432\u0441\u0435\u0433\u0434\u0430 \u0443\u043A\u0430\u0437\u044B\u0432\u0430\u0439\u0442\u0435 \u043F\u043E\u0434\u0442\u0438\u043F (MouseEvent \u0432\u043C\u0435\u0441\u0442\u043E Event), \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0441\u0432\u043E\u0439\u0441\u0442\u0432\u0430\u043C \u0432\u0440\u043E\u0434\u0435 key \u0438\u043B\u0438 clientX. Event.target \u2014 EventTarget, \u0442\u0430\u043A \u0447\u0442\u043E as <HTMLInputElement> \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E \u0434\u043B\u044F value/checked; \u0431\u0435\u0437 \u043D\u0435\u0433\u043E TS \u0437\u0430\u043F\u0440\u0435\u0442\u0438\u0442 \u0434\u043E\u0441\u0442\u0443\u043F, \u043F\u0440\u0435\u0434\u043E\u0442\u0432\u0440\u0430\u0449\u0430\u044F \u043E\u0448\u0438\u0431\u043A\u0438 \u0432\u0440\u043E\u0434\u0435 target.value \u043D\u0430 button.\n        FormData \u043F\u0440\u0435\u0434\u043F\u043E\u0447\u0442\u0438\u0442\u0435\u043B\u044C\u043D\u0435\u0435 \u0440\u0443\u0447\u043D\u043E\u0433\u043E \u0441\u0431\u043E\u0440\u0430 .value, \u043F\u043E\u0442\u043E\u043C\u0443 \u0447\u0442\u043E \u0442\u0438\u043F\u0438\u0437\u0438\u0440\u0443\u0435\u0442 \u043A\u043B\u044E\u0447\u0438 \u043F\u043E name \u0438 \u043E\u0431\u0440\u0430\u0431\u0430\u0442\u044B\u0432\u0430\u0435\u0442 \u0444\u0430\u0439\u043B\u044B \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438. \u0412 \u0431\u043E\u043B\u044C\u0448\u0438\u0445 \u0444\u043E\u0440\u043C\u0430\u0445 \u043A\u043E\u043C\u0431\u0438\u043D\u0438\u0440\u0443\u0439\u0442\u0435 \u0441 Partial<User> \u0434\u043B\u044F \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0439"
                            }
                        ];
                        if (Math.random() < 0.1) {
                            throw new Error('Сетевая ошибка: не удалось загрузить данные');
                        }
                        return [2 /*return*/, mockPosts];
                }
            });
        });
    }
    function handleSubmit(event) {
        return __awaiter(this, void 0, void 0, function () {
            var searchTerm, formData, response, filteredPosts, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (event) {
                            event.preventDefault();
                        }
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        if (!input) {
                            console.error("input отсутсвтует");
                            return [2 /*return*/];
                        }
                        searchTerm = input.value.trim();
                        if (!validateTitle(searchTerm)) {
                            alert('Заголовок должен содержать более 3 символов');
                            return [2 /*return*/];
                        }
                        formData = new FormData();
                        formData.append('title', searchTerm);
                        return [4 /*yield*/, simulateFetch({ title: searchTerm })];
                    case 2:
                        response = _a.sent();
                        if (!isPostResponse(response)) {
                            throw new Error('Неверный формат ответа от сервера');
                        }
                        if (isPostArray(response)) {
                            filteredPosts = filterPosts(response, searchTerm);
                            displayResults(filteredPosts);
                        }
                        else {
                            throw new Error(response.error);
                        }
                        return [3 /*break*/, 4];
                    case 3:
                        error_1 = _a.sent();
                        if (error_1 instanceof Error) {
                            alert("\u041E\u0448\u0438\u0431\u043A\u0430: ".concat(error_1.message));
                        }
                        else {
                            alert('Произошла неизвестная ошибка');
                        }
                        console.error('Search error:', error_1);
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        });
    }
    function handleInput(event) {
        var target = event.target;
        if (timeoutId !== null) {
            clearTimeout(timeoutId);
        }
        timeoutId = window.setTimeout(function () {
            if (target.value.trim().length > 3) {
                handleSubmit();
            }
        }, DEBOUNCE_DELAY);
    }
    input.addEventListener('input', handleInput);
    button.addEventListener('click', handleSubmit);
}
