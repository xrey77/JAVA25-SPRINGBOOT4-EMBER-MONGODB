import { module, test } from 'qunit';
import { setupTest } from 'ember_typescript_proj/tests/helpers';

module('Unit | Route | route-aboutus', function (hooks) {
  setupTest(hooks);

  test('it exists', function (assert) {
    const route = this.owner.lookup('route:route-aboutus');
    assert.ok(route);
  });
});
