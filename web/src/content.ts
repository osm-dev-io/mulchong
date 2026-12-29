export const phone = '1551-6956';
export const call = 'tel:' + phone.replaceAll('-', '');
export const instagram = 'https://www.instagram.com/watergun6700/';
const videoId = 'I3sxx3phOT0';
export const video = `https://www.youtube.com/watch?v=${videoId}`;
export const videoEmbed = `https://www.youtube-nocookie.com/embed/${videoId}`;
export const shop = 'https://smartstore.naver.com/kalgooksu';

import noodles from './assets/hero/home-hero-kalguksu.png';
import clams from './assets/menus/mulchong.png';
import pancake from './assets/menus/pajeon.png';
import pork from './assets/menus/suyuk.png';
import squid from './assets/menus/sundae.png';
import main from './assets/stores/cheonan-main-03.jpeg';
import hall from './assets/stores/cheonan-main-02.jpeg';
import manseok from './assets/stores/manseok-01.jpeg';
import queue from './assets/stores/manseok-02.jpeg';
import gunpo from './assets/stores/gunpo-03.jpeg';
import gunpoInterior from './assets/stores/gunpo-02.jpeg';
import royal from './assets/stores/yunggeonneung-01.jpeg';
import namyangju from './assets/stores/namyangju-01.jpeg';
import room from './assets/stores/namyangju-05.jpeg';
export const photos = {
  noodles,
  clams,
  pancake,
  pork,
  squid,
  main,
  hall,
  manseok,
  queue,
  gunpo,
  gunpoInterior,
  royal,
  namyangju,
  room,
};

export const stores = [
  {
    name: '천안 본점',
    place: 'FMcgUGDz',
    address: '충남 천안시 동남구 원성2교길 19-1',
    keywords: '충청남도 원성동',
  },
  {
    name: '만석공원점',
    place: 'GKU2N41g',
    address: '경기 수원시 장안구 정조로 1094-4 1층',
    keywords: '경기도 송죽동',
  },
  {
    name: '군포점',
    place: '5eUuKUDi',
    address: '경기 군포시 고산로151번길 6 2층',
    keywords: '경기도 당정동',
  },
  {
    name: '융건릉점',
    place: 'xuFM0v4h',
    address: '경기 화성시 병점구 장조1로 44 1층',
    keywords: '경기도 안녕동',
  },
  {
    name: '남양주점',
    place: 'GeUQ5cu8',
    address: '경기 남양주시 백봉로 32 근린상가A동 106호, 107호',
    keywords: '경기도 호평동 두산 알프하임',
  },
  {
    name: '안성점',
    opening: '2027년 1월 오픈 예정',
    address: '안성시 석정동 중앙로 324-7',
    keywords: '경기도 경기 안성시',
  },
] as const;

export const menu = [
  {
    photo: clams,
    name: '물총칼국수',
    description: '동죽, 바지락, 홍합을 가득 담은 칼국수',
  },
  {
    photo: pancake,
    name: '해물파전',
    description: '오징어와 다양한 해물을 넣고 노릇하게 부친 파전',
  },
  {
    photo: pork,
    name: '강황수육',
    description: '강황을 더해 부드럽게 삶은 돼지고기',
  },
  {
    photo: squid,
    name: '속초오징어순대',
    description: '속을 알차게 채워 계란옷을 입힌 오징어',
  },
];

export const steps = [
  {
    name: '창업 상담',
    description: '희망 지역과 창업 계획을 듣고 절차를 안내합니다.',
  },
  {
    name: '가맹 계약',
    description: '가맹 조건과 계약 내용을 함께 확인합니다.',
  },
  {
    name: '상권 분석',
    description: '상권과 입지를 살펴보고 점포를 선정합니다.',
  },
  {
    name: '매장 준비',
    description: '인테리어 공사를 하고 주방 기물을 갖춥니다.',
  },
  {
    name: '조리 교육',
    description: '본점의 조리법과 매장 운영 방법을 익힙니다.',
  },
  {
    name: '매장 오픈',
    description: '개점 준비 사항을 점검하고 영업을 시작합니다.',
  },
  {
    name: '운영 지원',
    description: '개점 이후에도 운영에 필요한 안내를 이어갑니다.',
  },
];
