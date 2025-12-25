import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export default class ComponentWithLayout extends Component {
  
  @tracked name = 'My World';
}