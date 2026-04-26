

  const title = document.querySelector('title').value;
  const imageURL = document.querySelector('imageURL').value;
  const content = document.querySelector('content').value;

  const postContainer = document.querySelector('postsContainer');

  document.querySelector('postForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const postDiv = document.createElement('div');
  postDiv.classList.add('post');

  let post = `<h4>${title}</h4><p>${content}</p>`;
  if(imageURL) {
    post += `<img src="${imageURL}" alt="${title}">`;
  }

  postDiv.innerHTML = post;
  postContainer.prepend(postDiv);

  document.querySelector('postForm').reset();
});