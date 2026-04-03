class EventEmitter {
  listeners = {};
  addListener(event, cp) {
    this.listeners[event] = this.listeners[event] || [];
    this.listeners[event].push(cp);
    return this;
  }
  on(event, cp) {
    return this.addListener(event, cp);
  }
  removeListner(event, cp) {
    let list = this.listeners[event];
    if (!list) return this;
    for (let i = list.length - 1; i >= 0; i--) {
      if (list[i] === cp) {
        list.splice(i, 1);
        break;
      }
    }
    return this;
  }
  off(event, cp) {
    return this.removeListner(event, cp);
  }
  once(event, cp) {
    this.listeners[event] = this.listeners[event] || [];
    const wrapper = (...args) => {
      cp(...args);
      this.off(event, wrapper);
    };
    this.listeners[event].push(wrapper);
    return this;
  }
  emit(event, ...args) {
    const fns = this.listeners[event];
    if (!fns) return false;
    fns.forEach((fn) => {
      fn(...args);
    });
    return true;
  }
  listenersCount(event) {
    const list = this.listeners[event];
    if (!list) return 0;
    return list.length;
  }
  rawListeners(event) {
    return this.listeners[event];
  }
}

const emitter = new EventEmitter();

emitter.on("start", () => console.log("first event"));
emitter.on("start", () => console.log("second event"));
emitter.once("start", (name) =>
  console.log("this is called once hope not to see it again by from ", name),
);
const fn = () => console.log("this for testing off");
emitter.off("start", fn);

console.log(emitter.listenersCount("start"));
console.log(emitter.rawListeners("start"));
emitter.emit("start", "MOHAMMED");
console.log(emitter.listenersCount("start"));
console.log(emitter.rawListeners("start"));
