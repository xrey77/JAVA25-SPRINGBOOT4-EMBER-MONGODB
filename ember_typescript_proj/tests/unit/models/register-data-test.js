import { setupTest } from 'ember_typescript_proj/tests/helpers';
import { module, test } from 'qunit';

module('Unit | Model | register data', function (hooks) {
  setupTest(hooks);

  // Replace this with your real tests.
  test('it exists', function (assert) {
    const store = this.owner.lookup('service:store');
    const model = store.createRecord('register-data', {});
    assert.ok(model, 'model exists');
  });
});
