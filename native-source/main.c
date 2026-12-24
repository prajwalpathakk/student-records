#include <stdio.h>
#include <string.h>
#include <stdlib.h>
#define MAX 250
typedef struct{int id;char name[64];double score;} Student;
static Student data[MAX];static int count=0;
int index_of(int id){for(int i=0;i<count;i++)if(data[i].id==id)return i;return -1;}
void load(void){FILE*f=fopen("students.tsv","r");if(!f)return;Student s;while(count<MAX&&fscanf(f,"%d\t%63[^\t]\t%lf\n",&s.id,s.name,&s.score)==3)data[count++]=s;fclose(f);}
int save(void){FILE*f=fopen("students.tsv.tmp","w");if(!f)return 0;for(int i=0;i<count;i++)fprintf(f,"%d\t%s\t%.2f\n",data[i].id,data[i].name,data[i].score);if(fclose(f)!=0)return 0;if(rename("students.tsv.tmp","students.tsv")==0)return 1;/* Preserve the original on platforms where rename cannot replace. */if(rename("students.tsv","students.tsv.bak")!=0)return 0;if(rename("students.tsv.tmp","students.tsv")==0){remove("students.tsv.bak");return 1;}rename("students.tsv.bak","students.tsv");return 0;}
int main(void){load();int option,id;while(1){printf("\n1 Add/update  2 List  3 Find  4 Delete  0 Exit\n");if(scanf("%d",&option)!=1||option==0)break;if(option==2){for(int i=0;i<count;i++)printf("%d | %s | %.2f\n",data[i].id,data[i].name,data[i].score);continue;}if(option<1||option>4)continue;printf("ID: ");if(scanf("%d",&id)!=1||id<1)break;int k=index_of(id);if(option==1){if(k<0&&count==MAX){puts("Limit reached");continue;}Student s={.id=id};printf("Name (one line): ");int c;while((c=getchar())!='\n'&&c!=EOF){}if(!fgets(s.name,sizeof s.name,stdin))break;s.name[strcspn(s.name,"\r\n")]=0;if(!*s.name||strchr(s.name,'\t')){puts("Invalid name");continue;}printf("Score 0-100: ");if(scanf("%lf",&s.score)!=1||s.score<0||s.score>100)break;if(k<0)k=count++;data[k]=s;if(!save())puts("Could not save.");}else if(k<0)puts("Not found");else if(option==3)printf("%d | %s | %.2f\n",data[k].id,data[k].name,data[k].score);else{data[k]=data[--count];if(!save())puts("Could not save.");}}return 0;}
