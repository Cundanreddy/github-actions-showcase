/**
 * A tiny module that exists purely so the CI workflows in this repo
 * have something real to install, lint, build, and test.
 */

function add(a, b) {
  return a + b;
}

function isEven(n) {
  return n % 2 === 0;
}

function isOdd(n){
  return !isEven(n);
}

module.exports = { add, isEven };
