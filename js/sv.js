// Registry: sheet files call these; js/app.js renders them in script order.
window.SV={items:[],
  part(id,zh,en){this.items.push({kind:'part',id,zh,en});},
  sheet(o){o.kind='sheet';this.items.push(o);},
  list(o){o.kind='list';this.items.push(o);},
  block(o){o.kind='block';this.items.push(o);}};
