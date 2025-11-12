interface Post {
  id: number;
  title: string;
  content: string;
}

interface PostDTO extends Post {
  author: string;
  source: string;
}

type PostResponse = PostDTO[] | { error: string };

function createPostSearch(containerSelector: string): void {
  const container = document.querySelector<HTMLElement>(containerSelector);
  if (!container) {
    throw new Error(`Container с "${containerSelector}" не найден`);
  }

  const input = container.querySelector<HTMLInputElement>('input.search-input');
  const button = container.querySelector<HTMLButtonElement>('button.search-button');
  const resultsList = container.querySelector<HTMLUListElement>('ul.search-results');

  if (!input || !button || !resultsList) {
    throw new Error('Требуюися элементы(input, button, ul) в контейнере');
  }

  let timeoutId: number | null = null;
  const debounceSearchDelay = 300;

  function isPostResponse(data: any): data is PostResponse {
    return Array.isArray(data) || 
           (typeof data === 'object' && data !== null && 'error' in data);
  }

  function isPostDTOArray(data: any): data is PostDTO[] {
    return Array.isArray(data) && 
           data.every(item => 
             typeof item === 'object' && 
             item !== null && 
             'id' in item && 
             'title' in item && 
             'content' in item &&
             'author' in item &&
             'source' in item
           );
  }

  function validateTitle(title: string): boolean {
    return title.trim().length > 3;
  }

  function filterPostsDTO(posts: PostDTO[], searchTerm: string): PostDTO[] {
    if (!searchTerm.trim()) return posts;
    
    const normalizedSearch = searchTerm.toLowerCase().normalize();
    const keywords = normalizedSearch.split(' ')
      .filter(word => word.length > 0)
      .map(word => word.trim());
    
    return posts.filter(post => {
      const normalizedTitle = post.title.toLowerCase().normalize();
      const normalizedContent = post.content.toLowerCase().normalize();
      const normalizedAuthor = post.author.toLowerCase().normalize();
      const normalizedSource = post.source.toLowerCase().normalize();
      
      return keywords.some(keyword => 
        normalizedTitle.includes(keyword) || 
        normalizedContent.includes(keyword) ||
        normalizedAuthor.includes(keyword) ||
        normalizedSource.includes(keyword)
      );
    });
  }

  function displayResultsDTO(posts: PostDTO[]): void {
    if (resultsList) {
      resultsList.innerHTML = '';
      
      if (posts.length === 0) {
        const noResults = document.createElement('li');
        noResults.textContent = 'Посты не найдены';
        noResults.className = 'no-results';
        resultsList.appendChild(noResults);
        return;
      }

      posts.forEach(post => {
        const listItem = document.createElement('li');
        listItem.className = 'post-item';
        
        const title = document.createElement('h3');
        title.textContent = post.title;
        title.className = 'post-title';
        
        const content = document.createElement('p');
        content.textContent = post.content.length > 200 
          ? post.content.substring(0, 200) + '...' 
          : post.content;
        content.className = 'post-content';
        
        const meta = document.createElement('div');
        meta.className = 'post-meta';
        meta.innerHTML = `
          <span class="post-author">Автор: ${post.author}</span>
          <span class="post-source">Источник: ${post.source}</span>
          <span class="post-id">ID: ${post.id}</span>
        `;
        
        listItem.appendChild(title);
        listItem.appendChild(content);
        listItem.appendChild(meta);
        
        resultsList.appendChild(listItem);
      });
    }
  }

  async function simulateFetch(): Promise<PostResponse> {
    await new Promise(resolve => setTimeout(resolve, 500));

    const mockPostsDTO: PostDTO[] = [
      { 
        id: 1, 
        title: "Типизация document.querySelector", 
        content: "document.querySelector возвращает Element | null, где Element — базовый тип без специфических свойств вроде value или checked. TypeScript не может автоматически вывести точный тип элемента по селектору, потому что селектор — строка, а не метаданные. Чтобы указать ожидаемый тип, используйте generic-версию querySelector<TElement>(), где TElement — конкретный HTML-тип, например HTMLInputElement. Это заставляет TS проверять наличие свойств и методов. \n Механизм: Generic подставляет TElement в возвращаемый тип, так что если селектор вернёт null или неподходящий элемент, TS выдаст ошибку при использовании. Это лучше, чем базовый Element, где value вызовет ошибку только в runtime.\nПример: Выбор input без типизации приводит к проблемам.",
        author: "Александр Гражданцев",
        source: "Лекция 10"
      },
      { 
        id: 2, 
        title: "Работа с HTMLElement и EventTarget", 
        content: `Все DOM-элементы наследуют от HTMLElement, который предоставляет общие свойства: id, className, style, innerText, innerHTML. EventTarget — ещё более базовый, для addEventListener/removeEventListener. TypeScript типизирует эти иерархии, так что querySelector<HTMLElement> даёт доступ к базовым методам, а конкретный тип — к специфическим.
        Механизм: Наследование типов отражает DOM-иерархию: HTMLElement extends Element, HTMLInputElement extends HTMLElement. Это позволяет использовать общие свойства без приведения типов, но для value нужно уточнить подтип.
        Пример: Манипуляции с div — базовые свойства доступны сразу.`,
        author: "Александр Гражданцев",
        source: "Лекция 10"
      },
      { 
        id: 3, 
        title: "Типизация событий: MouseEvent, KeyboardEvent, InputEvent", 
        content: `События в DOM — объекты с типами вроде MouseEvent или KeyboardEvent. addEventListener принимает колбэк с параметром event: Event, но для точности указывайте подтип. TS предоставляет все стандартные типы событий, включая свойства вроде clientX или key.
        Механизм: Event — базовый тип с target: EventTarget и currentTarget: EventTarget. Подтипы добавляют свойства: MouseEvent — clientX/Y, KeyboardEvent — key/code. Target требует as, потому что может быть любым EventTarget.
        Пример MouseEvent: Обработка клика с координатами.`,
        author: "Александр Гражданцев",
        source: "Лекция 10"
      },
      { 
        id: 4, 
        title: "Типизация форм: HTMLFormElement и FormData", 
        content: `Формы типизируются как HTMLFormElement, с методами submit(), reset() и elements: HTMLCollectionOf<FormControl>. FormData — утилита для извлечения данных, типизированная как объект с get()/set(), где значения — FormDataEntryValue (string | File | null).
        Механизм: SubmitEvent имеет target: HTMLFormElement, currentTarget: EventTarget. FormData конструктор принимает form, типизируя ключи по name атрибутам.
        Пример submit с preventDefault и FormData.`,
        author: "Александр Гражданцев",
        source: "Лекция 10"
      },
      { 
        id: 5, 
        title: "Полезные советы по работе с DOM и TypeScript", 
        content: `Уточнение типов в querySelector — ключ к безопасности: без <HTMLInputElement> вы ограничены базовыми свойствами Element, что приводит к частым as или ошибкам. Проверка на null обязательна, так как DOM динамичен — элементы могут добавляться/удаляться. Non-null ! используйте редко, только после явного создания (createElement), иначе рискуете крашем.
        Для событий всегда указывайте подтип (MouseEvent вместо Event), чтобы получить доступ к свойствам вроде key или clientX. Event.target — EventTarget, так что as <HTMLInputElement> необходимо для value/checked; без него TS запретит доступ, предотвращая ошибки вроде target.value на button.
        FormData предпочтительнее ручного сбора .value, потому что типизирует ключи по name и обрабатывает файлы автоматически. В больших формах комбинируйте с Partial<User> для обновлений`,
        author: "Александр Гражданцев",
        source: "Лекция 10"
      }
    ];

    if (Math.random() < 0.1) {
      throw new Error('Сетевая ошибка: не удалось загрузить данные');
    }

    return mockPostsDTO;
  }

  async function handleSubmit(event?: Event): Promise<void> {
    if (event) {
      event.preventDefault();
    }

    try {
      if (input) {
        const searchTerm = input.value.trim();
        
        if (!validateTitle(searchTerm)) {
          alert('Заголовок должен содержать более 3 символов');
          return;
        }

        const formData = new FormData();
        formData.append('title', searchTerm);

        const response = await simulateFetch();

        if (!isPostResponse(response)) {
          throw new Error('Неверный формат ответа от сервера');
        }

        if (isPostDTOArray(response)) {
          const filteredPostsDTO = filterPostsDTO(response, searchTerm);
          displayResultsDTO(filteredPostsDTO);
        } else {
          throw new Error(response.error);
        }
      }
    } catch (error) {
      if (error instanceof Error) {
        alert(`Ошибка: ${error.message}`);
      } else {
        alert('Произошла неизвестная ошибка');
      }
      console.error('Search error:', error);
    }
  }

  function handleInput(event: InputEvent): void {
    const target = event.target as HTMLInputElement;
    
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }
    
    timeoutId = window.setTimeout(() => {
      if (target.value.trim().length > 3) {
        handleSubmit();
      }
    }, debounceSearchDelay);
  }

  input.addEventListener('input', handleInput as EventListener);
  button.addEventListener('click', handleSubmit as EventListener);
}

document.addEventListener('DOMContentLoaded', () => {
  try {
    createPostSearch('.search-container');
  } catch (error) {
    if (error instanceof Error) {
      alert(`Ошибка инициализации поиска: ${error.message}`);
    }
  }
});