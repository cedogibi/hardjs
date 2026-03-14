export class Element {
    #el;
    #name;
  
    constructor(name, type = "div") {
      this.#name = name;
      this.#el = document.createElement(type);
      document.body.appendChild(this.#el);
  
      const proxy = new Proxy(this, {
        get(target, prop) {
          if (prop in target) return target[prop];
  
          const value = target.#el[prop];
          if (typeof value === "function") {
            return (...args) => {
              const result = value.apply(target.#el, args);
              return result === undefined ? proxy : result;
            };
          }
          return value;
        },
        set(target, prop, value) {
          if (prop in target) {
            target[prop] = value;
          } else {
            target.#el[prop] = value;
          }
          return true;
        },
      });
  
      return proxy;
    }
  
    on(type, fn) {
      this.#el.addEventListener(type, fn);
      return this;
    }
  
    el() {
      return this.#el;
    }
  }