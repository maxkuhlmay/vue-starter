import List from '@/app/templates/components/List.vue';
import Item from '@/app/templates/components/ListItem.vue';
import Text from '@/app/templates/components/Text.vue';
import Image from '@/app/templates/components/TextImage.vue';
import Basic from '@/app/templates/pages/Basic.vue';

const config = {
  componentMappings: {
    'spa-lm:pages/basic': Basic,

    'spa-lm:components/textImage': Image,
    'spa-lm:components/text': Text,
    'spa-lm:components/list': List,
    'spa-lm:components/listItem': Item,
  },
};

export default config;
