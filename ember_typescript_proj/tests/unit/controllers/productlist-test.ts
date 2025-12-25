import { module, test } from 'qunit';
import { setupTest } from 'ember_typescript_proj/tests/helpers';

module('Unit | Controller | productlist', function (hooks) {
  setupTest(hooks);

  // TODO: Replace this with your real tests.
  test('it exists', function (assert) {
    const controller = this.owner.lookup('controller:productlist');
    assert.ok(controller);
  });
});
