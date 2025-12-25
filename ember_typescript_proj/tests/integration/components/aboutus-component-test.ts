import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember_typescript_proj/tests/helpers';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';

module('Integration | Component | aboutus-component', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(hbs`<AboutusComponent />`);

    assert.dom().hasText('');

    // Template block usage:
    await render(hbs`
      <AboutusComponent>
        template block text
      </AboutusComponent>
    `);

    assert.dom().hasText('template block text');
  });
});
