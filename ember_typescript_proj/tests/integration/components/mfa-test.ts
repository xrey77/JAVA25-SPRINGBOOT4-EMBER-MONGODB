import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember_typescript_proj/tests/helpers';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';

module('Integration | Component | mfa', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(hbs`<Mfa />`);

    assert.dom().hasText('');

    // Template block usage:
    await render(hbs`
      <Mfa>
        template block text
      </Mfa>
    `);

    assert.dom().hasText('template block text');
  });
});
