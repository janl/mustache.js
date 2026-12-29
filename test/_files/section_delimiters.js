({
  name: 'Ada',
  wrap: function () {
    return function (text, render) {
      return '(' + render(text) + ')';
    };
  }
});
