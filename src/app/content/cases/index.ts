import { medtwin } from './medtwin';
import { zeroFuite } from './zero-fuite';
import { medibook } from './medibook';
import { dataTransformer } from './data-transformer';
import { edumanager } from './edumanager';
import { vulntrack } from './vulntrack';
import { skillup } from './skillup';
import { techshop } from './techshop';
import { iitClubs } from './iit-clubs';
import { CaseStudy } from '../types';

/** L'étude de cas de chaque projet, par adresse (slug). */
export const CASES: Record<string, CaseStudy> = {
  medtwin,
  'zero-fuite': zeroFuite,
  medibook,
  'data-transformer': dataTransformer,
  edumanager,
  vulntrack,
  skillup,
  techshop,
  'iit-clubs': iitClubs,
};
