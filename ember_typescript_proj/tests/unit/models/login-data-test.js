import { setupTest } from 'ember_typescript_proj/tests/helpers';
import { module, test } from 'qunit';

module('Unit | Model | login data', function (hooks) {
  setupTest(hooks);

  // Replace this with your real tests.
  test('it exists', function (assert) {
    const store = this.owner.lookup('service:store');
    const model = store.createRecord('login-data', {});
    assert.ok(model, 'model exists');
  });
});
